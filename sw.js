const CACHE_NAME = 'challenge-gen-v2';
const urlsToCache = [
  '/',
  './index.html',
  '/css/main.css',
  '/js/main.js',
  '/data/games-index.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .catch(err => console.log('SW Install Error:', err))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
