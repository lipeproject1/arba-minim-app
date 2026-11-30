// Permite instalar la app y abrir la pantalla aunque la señal sea mala.
// Siempre busca primero la versión nueva; si no hay internet usa la guardada.
var CACHE = 'arba-minim-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(function (r) {
    var copia = r.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copia); });
    return r;
  }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match('./'); }); }));
});
