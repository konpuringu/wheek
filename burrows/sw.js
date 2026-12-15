// The build pins one complete set of files per release. Each GitHub Pages
// project on the same origin owns just the caches under its own scope.
const scope = self.registration.scope;
const prefix = 'wheek-burrows:' + scope + ':';
const version = prefix + '4a8dd2c31c8a295411ac';
const files = {
  "index.html": "sha256-L0t7PCjPahmMblWmD5Wj27tiCWNY/aebil9BXm/ESvY=",
  "Burrows.html": "sha256-SHPYhJlP/0yz0vTS21Hmx3Vb0hfb6tZBJ7RJd38qJzQ=",
  "grotto.mp3": "sha256-+UqQ5pJhaz+Sz14rdG5UVOwOT7U8e17vSLLpZO7H0Ms=",
  "honeybell.mp3": "sha256-ZZut+tAUeLrTrQgVB/2pnQ44Lxca+qEmQajNmERquaI=",
  "starfall.mp3": "sha256-NxpETBdI+J6V63u9dbOVAd16UoeMBmnPdowshmJ9nR8=",
  "duet.mp3": "sha256-LUaQfWCAmXP5Ant42RKYuFPbwi3LZmj954VUwnhXY9A=",
  "parade.mp3": "sha256-zNUQQToQbkP+Qfr7dQP58uLm+jatYMBOTshznNe+kt0=",
  "manifest.webmanifest": "sha256-H4q9AY594WoENNCwehhOaWM7pAfVd00ywFAxJHpRT0k=",
  "icons/apple-touch-icon.png": "sha256-Bri3L621BvHnoUEYrsaxQMVvOmDy26BOvKtyrCqgpyk=",
  "icons/wheek-32.png": "sha256-eDD+7onB+fpKBwGB7sMk9/sBU1PajC3ZoujpdAk9K0w=",
  "icons/wheek-192.png": "sha256-oJlNI/626q+W3hZ7CJxWaIUn+fAchCdGiHaUUL40Ttw=",
  "icons/wheek-512.png": "sha256-ceLMzO5hCz+u+c/V8wQ9jykjHfuc91tE4DwZSbszm7g="
};
const urls = new Map(Object.entries(files).map(([path, hash]) => [
  new URL(path, scope).href, hash
]));
const entry = new URL('index.html', scope).href;

let saving;
async function ensureSaved() {
  if (saving) return saving;
  saving = (async () => {
    const cache = await caches.open(version);
    const present = new Set((await cache.keys()).map(request => request.url));
    const missing = [];
    for (const [url, hash] of urls) {
      if (!present.has(url)) {
        missing.push(new Request(url, {
          cache: 'reload',
          integrity: hash,
          credentials: 'same-origin'
        }));
      }
    }
    // addAll commits atomically. A failed download leaves the active copy intact.
    if (missing.length) await cache.addAll(missing);
  })();
  try { await saving; } finally { saving = null; }
}

self.addEventListener('install', event => {
  event.waitUntil(ensureSaved().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data !== 'check-offline' || !event.ports[0]) return;
  const reply = ready => event.ports[0].postMessage({ready});
  event.waitUntil(ensureSaved().then(() => reply(true), () => reply(false)));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  // Both Safari bookmarks and the manifest start URL can launch the game.
  const key = url.href === scope ? entry : url.href;
  if (!urls.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    return (await cache.match(key, {ignoreVary: true})) || fetch(request);
  })());
});
