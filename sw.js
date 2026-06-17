// Service Worker - Salim AI PWA
const CACHE_NAME = 'salim-ai-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/prayer-times.js',
  '/js/salim-avatar.js',
  '/js/app.js',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
