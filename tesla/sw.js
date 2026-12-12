// Tesla Toolbox: спершу мережа (щоб оновлення приходили одразу), без мережі — кеш.
var CACHE = 'tesla-toolbox-v6';
var SHELL = ['./', 'index.html', 'drive.html', 'link.html', 'gmeter.html', 'phone.html', 'guide.html', 'limit.html', 'zones.html', 'share.html', 'where.html', 'viz.html',
  'common.css', 'trips.js', 'car-link.js', 'geo.js', 'zones.js', 'share.js', 'diag.js',
  'vendor/peerjs.min.js', 'vendor/qrcode.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var settled = false;
    function fromCache() {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
    }
    var timer = setTimeout(function () {
      if (!settled) { settled = true; resolve(fromCache()); }
    }, 3000);
    fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      clearTimeout(timer);
      if (!settled) { settled = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      if (!settled) { settled = true; resolve(fromCache()); }
    });
  }));
});
