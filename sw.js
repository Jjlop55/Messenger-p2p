self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first: не кэшируем агрессивно, чтобы всегда приходили свежие обновления сайта
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
