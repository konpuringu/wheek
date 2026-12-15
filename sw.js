// The build pins one complete set of files per release. Each GitHub Pages
// project on the same origin owns just the caches under its own scope.
const scope = self.registration.scope;
const prefix = 'wheek:' + scope + ':';
const version = prefix + 'ddc1acf927ad8ecedd7f';
const files = {
  "index.html": "sha256-Dby6SfdWir4WhLsX2i3a5UnWipEgQMitClbV8t6sbDE=",
  "Wheek.html": "sha256-CDYRo5hWE4+ryQdqVKkZkZVCdodYrgZwr3lBTl0h3mc=",
  "manifest.webmanifest": "sha256-HwxB430ZBq2FbX9ePK9UEiAtIe8tnyA+yek3dA+SF4g=",
  "icons/apple-touch-icon.png": "sha256-jsulrHQX/R8ESQ+ZUHojq/bJQPpxFuMyWYeFsSEcCP4=",
  "icons/wheek-32.png": "sha256-QENyI8aRaXPmBb+PqOsXNQCxXbf0/j3ZzRX276hN7o4=",
  "icons/wheek-192.png": "sha256-9h93KeS3qT5qj/nYZmO+vf3UM99zH6Zx3fWlRLjVOGM=",
  "icons/wheek-512.png": "sha256-OINTshZ+eTcO4JPmqtCxXfDRdXM8Q7fmQUTBkPZt+QE=",
  "tune0.mp3": "sha256-rz0Lt+bJz5xjqRjC5CImOp3YdYZy/sT9jg9KbnhDG90=",
  "tune1.mp3": "sha256-e7+S2Mn/0ZW7vDNiCv7fbE8WIbhNNQAM20vDAiDBX/c=",
  "tune2.mp3": "sha256-KSQldafQh3rgpiQndUsrnils0JEHbe3qdqpJiSIblZg=",
  "tune3.mp3": "sha256-lYvcELSiOxiGWLB6yW8bpNnJjKZSnmnmRpGACY21z3Q=",
  "tune4.mp3": "sha256-9HEF3PmvKGo49dY3ovc5KnlWN8gGECsbLS6q0jcfu/8="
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
