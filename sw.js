const CACHE_NAME = 'vedic-pariwar-v2';
const APP_SHELL = [
  './',
  './index.html',
  './css/styles.css',
  './js/data.js',
  './js/admin.js',
  './js/supabase-adapter.js',
  './js/image-compress.js',
  './js/app.js',
  './manifest.json',
  './assets/vedic-logo.jpg',
  './assets/hero-banner.jpg',
  './assets/group-ayurveda.jpg',
  './assets/group-organic.jpg',
  './assets/group-gauseva.jpg',
  './assets/group-sanskar.jpg',
  './assets/group-shg.jpg',
  './assets/group-jaigoumeta.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached || fetch(event.request).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          return res;
        }).catch(() => caches.match('./index.html'))
      )
    );
  }
});
