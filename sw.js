// The build pins one complete set of files per release. Each GitHub Pages
// project on the same origin owns just the caches under its own scope.
const scope = self.registration.scope;
const prefix = 'wheek:' + scope + ':';
const version = prefix + '56bde0e232ead9d27d07';
const files = {
  "index.html": "sha256-BCHDXT1y4Yle0H8Zr/rA8+TRojoURELffdpqBaoFvsc=",
  "Wheek.html": "sha256-cknw2+g4LWh0ZCL0q0GutNvRdgI1EkT2/kJAAvsb63s=",
  "manifest.webmanifest": "sha256-2IEzw/96D8eP4w1fd/0oYIEKJ01GBvBQgK3gx4qS1QU=",
  "icons/apple-touch-icon.png": "sha256-74dLiO4YDBVYyuIS0S0EmxjVQQJ5yMPBJHMldH+hBcQ=",
  "icons/wheek-32.png": "sha256-eQQxQOlvDdxCp/5JK4ers/Y10pejmjSek4taEgZmTII=",
  "icons/wheek-192.png": "sha256-GrOzGThFIGsOvGLc0eb2tdkH87KsAY+5eSx1qmbBXWg=",
  "icons/wheek-512.png": "sha256-RwIYqb0E7xKOS1sNnyWdnA4Q7Rw7Nstr2YmZ8oabSVY=",
  "orchard/mittens.mp3": "sha256-G9IM0s9YYlOr+T8pf3Im0Pm04rNNlQ4gfZpDWYUs3XI=",
  "orchard/lap.mp3": "sha256-An1nuV/zyvdvMbGCV/sb7kLxikyTfbGBvO0dHiiTFZ0=",
  "orchard/crunch.mp3": "sha256-CR0rO/ytl/vaQCiVluOonJjxonqYInNft7ifTkFVK2I="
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
