// The build pins one complete set of files per release. Each GitHub Pages
// project on the same origin owns just the caches under its own scope.
const scope = self.registration.scope;
const prefix = 'wheek:' + scope + ':';
const version = prefix + 'bfa2ceb7f3bf4fa306d6';
const files = {
  "index.html": "sha256-4+lbxwe/VuPPDcZIeDwgMdpXbUEAbiz+vc5xYcz+QEc=",
  "Wheek.html": "sha256-d0iCdMU3UJBaiXXgwaVQeQB2/m3koBVJ512li9Uec54=",
  "manifest.webmanifest": "sha256-gSAhacpRHjlgDJnZPkFdXgwD01UeKlMWideeRBRuVZU=",
  "icons/apple-touch-icon.png": "sha256-1UPZEzlJuS9lPC5mV/eVQNkQb8KV5uFd21C6fmRH0iY=",
  "icons/wheek-32.png": "sha256-i5L168sawdkL3Oc8yip++KU6ueJ8QSE/qW2wuCPp7Tw=",
  "icons/wheek-192.png": "sha256-v8jpR7Q4Bdw6kKBk0dF0rrITuL8EjXu9wsdZCsxtWXQ=",
  "icons/wheek-512.png": "sha256-PoKjrEHs5aErrewWenQbPJLvZsJdDDxEqZUjZkbLvmM=",
  "tune0.mp3": "sha256-rz0Lt+bJz5xjqRjC5CImOp3YdYZy/sT9jg9KbnhDG90=",
  "tune1.mp3": "sha256-e7+S2Mn/0ZW7vDNiCv7fbE8WIbhNNQAM20vDAiDBX/c=",
  "tune2.mp3": "sha256-KSQldafQh3rgpiQndUsrnils0JEHbe3qdqpJiSIblZg=",
  "tune3.mp3": "sha256-lYvcELSiOxiGWLB6yW8bpNnJjKZSnmnmRpGACY21z3Q=",
  "tune4.mp3": "sha256-9HEF3PmvKGo49dY3ovc5KnlWN8gGECsbLS6q0jcfu/8=",
  "burrows/grotto.mp3": "sha256-+UqQ5pJhaz+Sz14rdG5UVOwOT7U8e17vSLLpZO7H0Ms=",
  "burrows/honeybell.mp3": "sha256-ZZut+tAUeLrTrQgVB/2pnQ44Lxca+qEmQajNmERquaI=",
  "burrows/starfall.mp3": "sha256-NxpETBdI+J6V63u9dbOVAd16UoeMBmnPdowshmJ9nR8=",
  "burrows/duet.mp3": "sha256-LUaQfWCAmXP5Ant42RKYuFPbwi3LZmj954VUwnhXY9A=",
  "burrows/parade.mp3": "sha256-zNUQQToQbkP+Qfr7dQP58uLm+jatYMBOTshznNe+kt0=",
  "orchard/mittens.mp3": "sha256-G9IM0s9YYlOr+T8pf3Im0Pm04rNNlQ4gfZpDWYUs3XI=",
  "orchard/bell.mp3": "sha256-QANhIUCKsrFui45p12MjdUfW/fUH1jRhjKDNJr0VV7M=",
  "orchard/sky.mp3": "sha256-c28PtxIMZek8aQs65uSTIbrISyEFLEPSIQhHNFmMKJc=",
  "orchard/lap.mp3": "sha256-An1nuV/zyvdvMbGCV/sb7kLxikyTfbGBvO0dHiiTFZ0=",
  "orchard/half.mp3": "sha256-y/Cer4BRycccIKE4j7DFSJtf1jSUH3aBU5V3N07Xa2I=",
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
