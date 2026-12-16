// The build pins one complete set of files per release. Each GitHub Pages
// project on the same origin owns just the caches under its own scope.
const scope = self.registration.scope;
const prefix = 'wheek:' + scope + ':';
const version = prefix + 'c3163fcd6496ae50f56b';
const files = {
  "index.html": "sha256-qnPgfWcTWJ8Y7ul9sSB5hKqYz/RlVX5+1t41BMkoXys=",
  "Wheek.html": "sha256-PleFJThKaoaAaw7suY0rpI5jpODN7oqjAgnbq2mM1HU=",
  "manifest.webmanifest": "sha256-BuOXEV30zkX516RCu5hbPW48MBpXWAcw7HJZvKKg8iU=",
  "icons/apple-touch-icon.png": "sha256-74dLiO4YDBVYyuIS0S0EmxjVQQJ5yMPBJHMldH+hBcQ=",
  "icons/wheek-32.png": "sha256-eQQxQOlvDdxCp/5JK4ers/Y10pejmjSek4taEgZmTII=",
  "icons/wheek-192.png": "sha256-GrOzGThFIGsOvGLc0eb2tdkH87KsAY+5eSx1qmbBXWg=",
  "icons/wheek-512.png": "sha256-RwIYqb0E7xKOS1sNnyWdnA4Q7Rw7Nstr2YmZ8oabSVY=",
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
