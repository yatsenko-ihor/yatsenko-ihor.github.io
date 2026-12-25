// Tesla Toolbox: спершу мережа (щоб оновлення приходили одразу), без мережі — кеш.
var CACHE = 'tesla-toolbox-v22';
var SHELL = ['./', 'index.html', 'drive.html', 'link.html', 'gmeter.html', 'phone.html', 'guide.html', 'limit.html', 'zones.html', 'share.html', 'where.html', 'viz.html',
  'common.css', 'trips.js', 'car-link.js', 'geo.js', 'zones.js', 'share.js', 'diag.js', 'ice.js', 'nav.js', 'theme.js', 'look.html', 'rain.html', 'autobahn.html', 'planes.html', 'country.html', 'stops.html', 'eco.html',
  'shell.js', 'data.html', 'status.html', 'profiles.html', 'accel.html', 'weather.html', 'chargers.html', 'radio.html', 'board.html', 'park.html', 'arrive.html', 'ttt.html', 'convoy.html',
  'osm.js', 'limitlog.js', 'limitcore.js', 'countries.js', 'over.html', 'marks.html', 'recent.html', 'bridges.html', 'around.html', 'ahead.html', 'wind.html', 'sos.html', 'signs.html', 'plates.html', 'openhours.js', 'linkify.js', 'prestore.js', 'routes.html', 'plan.html', 'chargeplan.html', 'chargeplan-core.js', 'chargeplan-data.js', 'drivers.html', 'home.html', 'walk.html', 'adventure.html', 'commute.html', 'prefetch.html', 'map.html', 'panel.html', 'arcade.html', 'hockey.html', 'reaction.html', 'booth.html', 'songs.html',
  'vendor/peerjs.min.js', 'vendor/qrcode.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== IMG && k !== TILES; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

var IMG = 'tesla-toolbox-img-v1', IMG_MAX = 150, TILES = 'tt-tiles-v1';

// Фото з Вікіпедії: спершу кеш, потім мережа. Зберігаємо лише CORS-відповіді (непрозорі займають забагато квоти).
function image(req) {
  return caches.open(IMG).then(function (c) {
    return c.match(req.url).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res.ok && res.type === 'cors') {
          c.put(req.url, res.clone()).then(function () { return c.keys(); }).then(function (keys) {
            for (var i = 0; i < keys.length - IMG_MAX; i++) c.delete(keys[i]);
          });
        }
        return res;
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method === 'GET' && new URL(req.url).hostname === 'upload.wikimedia.org') { e.respondWith(image(req)); return; }
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var settled = false;
    function fromCache() {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
    }
    var timer = setTimeout(function () {
      if (!settled) { settled = true; resolve(fromCache()); }
    }, 6000);
    // no-cache: браузер перепитує сервер (ETag), а не бере файл зі свого HTTP-кешу на 10 хвилин
    fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      clearTimeout(timer);
      if (!settled) { settled = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      if (!settled) { settled = true; resolve(fromCache()); }
    });
  }));
});
