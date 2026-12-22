/* sw.js: service worker pembungkus PWA OGS Story Development App.
 *
 * Hanya file pembungkus (halaman, manifest, ikon) yang disimpan, supaya aplikasi terbuka cepat dan
 * bilah "tidak ada koneksi" tetap tampil saat offline. Data aplikasi dari Google Apps Script tidak
 * pernah disimpan di sini: permintaan ke domain lain dibiarkan langsung ke internet.
 * Naikkan VERSION setiap kali isi file pembungkus diubah.
 */
var VERSION = 'ogs-pwa-v1';
var SHELL = [
  './',
  './index.html',
  './manifest.json',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32x32.png',
  './icons/favicon-16x16.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Halaman: ambil versi terbaru dulu, pakai salinan hanya saat offline.
  // Parameter (?reset=, ?story=) tidak ikut menjadi kunci cache.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put('./index.html', copy); }); }
        return res;
      }).catch(function () { return caches.match('./index.html'); })
    );
    return;
  }

  // Ikon dan manifest: dari cache, lalu diperbarui di belakang layar.
  event.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
        return res;
      });
      return hit || net;
    })
  );
});
