/* ==========================================================================
   Absensi Presensi - Service Worker (shell PWA)
   Hanya meng-cache file shell milik asal (origin) ini sendiri: index.html,
   manifest, dan ikon. Permintaan ke script.google.com (isi iframe aplikasi)
   SENGAJA tidak disentuh sama sekali oleh service worker ini, karena itu berjalan
   di asal/origin yang berbeda dan harus tetap mengambil data langsung dari
   server Apps Script, termasuk saat offline-sync berjalan di dalamnya.
   ========================================================================== */

const CACHE_NAME = 'absensi-shell-v1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/favicon-16x16.png',
  './icons/favicon-32x32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(SHELL_ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Jangan pernah ikut campur permintaan ke asal lain (mis. script.google.com
  // di dalam iframe). Biarkan browser menanganinya langsung seperti biasa.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then(function (cached) {
      const network = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      // Shell statis: tampilkan dari cache dulu kalau ada (cepat & bisa offline),
      // sambil tetap memperbarui cache di belakang layar saat online.
      return cached || network;
    })
  );
});
