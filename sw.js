// Travel Log — service worker
// Caches the app itself so it opens with no signal. Trip data is NOT cached
// here; the app keeps its own saved copy. Bump CACHE when you change files.
const CACHE = 'travel-log-v13';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;                       // API calls are POST — never cached
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;        // fonts, Google — straight to network

  // The page itself: try the network first so updates show up, fall back offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Icons and the manifest: cache first.
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
