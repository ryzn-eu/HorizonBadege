const CACHE_NAME = 'horizon-badge-v1';
const urlsToCache = [
  './index.html',
  './manifest.json'
];

// Installa il service worker e salva i file in cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Risponde alle richieste di rete
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Ritorna la cache se c'è, altrimenti fa la chiamata di rete
        return response || fetch(event.request);
      })
  );
});
