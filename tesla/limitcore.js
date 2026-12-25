// Рушій «ліміт на поточній дорозі» без екрана: підписується на Geo, тягне дороги з OSM і веде журнал перевищень.
// Потрібні osm.js, geo.js, limitlog.js. Результат: LimitCore.last() = { lim, none, road, kmh }.
var LimitCore = (function () {
  'use strict';
  var RADIUS = 2000, REFETCH = 1200, ways = [], fetchAt = null, loading = false, failAt = 0, curId = null, out = { lim: null, none: false, road: '', kmh: 0 }, tol = 5, started = false, cur = null, prev = null;
  try { tol = +(localStorage.getItem('tt-limit-tol') || 5); } catch (e) {}
  function load(f) {
    loading = true; var at = { lat: f.lat, lon: f.lon };
    OSM.q('[out:json][timeout:20];way(around:' + RADIUS + ',' + f.lat.toFixed(5) + ',' + f.lon.toFixed(5) + ')' +
      '[highway~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$"];out tags geom;').then(function (j) {
      ways = (j.elements || []).filter(function (w) { return w.geometry && w.geometry.length > 1; }).map(function (w) {
        var a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
        w.geometry.forEach(function (p) { if (p.lat < a) a = p.lat; if (p.lat > b) b = p.lat; if (p.lon < c) c = p.lon; if (p.lon > d) d = p.lon; });
        return { id: w.id, tags: w.tags || {}, g: w.geometry, box: [a, b, c, d] };
      });
      fetchAt = at; loading = false; failAt = 0;
    }, function () { loading = false; failAt = Date.now(); });
  }
  function match(f) {
    var kx = 111320 * Math.cos(f.lat * Math.PI / 180), ky = 110540, pad = 60, best = null, bestScore = Infinity, useHdg = f.hdg != null && f.spd > 2;
    for (var i = 0; i < ways.length; i++) {
      var w = ways[i], bx = w.box;
      if ((bx[0] - f.lat) * ky > pad || (f.lat - bx[1]) * ky > pad || (bx[2] - f.lon) * kx > pad || (f.lon - bx[3]) * kx > pad) continue;
      for (var j = 1; j < w.g.length; j++) {
        var ax = (w.g[j - 1].lon - f.lon) * kx, ay = (w.g[j - 1].lat - f.lat) * ky, bx2 = (w.g[j].lon - f.lon) * kx, by = (w.g[j].lat - f.lat) * ky;
        var dx = bx2 - ax, dy = by - ay, len2 = dx * dx + dy * dy, t = len2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2)) : 0;
        var px = ax + t * dx, py = ay + t * dy, dist = Math.sqrt(px * px + py * py);
        if (dist > 35) continue;
        var score = dist;
        if (useHdg) { var sb = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360, df = Math.abs(sb - f.hdg) % 180; if (df > 90) df = 180 - df; if (df > 30) score += 25 + df * 0.3; }
        if (w.id === curId) score -= 8;
        if (score < bestScore) { bestScore = score; best = w; }
      }
    }
    return best;
  }
  function parseMax(tags) {
    var v = tags.maxspeed, m;
    if (!v) return tags.highway === 'living_street' ? { v: 10 } : null;
    if (/^\d+$/.test(v)) return { v: +v };
    if ((m = /^(\d+)\s*mph$/.exec(v))) return { v: Math.round(+m[1] * 1.609) };
    if (v === 'none') return { none: true };
    if (v === 'walk') return { v: 7 };
    if ((m = /^([A-Z]{2}):(urban|rural|motorway|living_street)$/.exec(v))) {
      var de = m[1] === 'DE';
      if (m[2] === 'urban') return { v: 50 };
      if (m[2] === 'rural') return { v: de ? 100 : 90 };
      if (m[2] === 'motorway') return de ? { none: true } : { v: 130 };
      return { v: 10 };
    }
    return null;
  }
  function tick() {
    var f = cur || (window.Geo && Geo.last()); if (!f) return;
    if (f && !loading && Date.now() - failAt > 15000 && (!fetchAt || OSM.hav(fetchAt.lat, fetchAt.lon, f.lat, f.lon) > REFETCH)) load(f);
    var stale = Date.now() - f.t > 5000, kmh = stale ? 0 : f.spd * 3.6;
    var w = stale ? null : match(f); curId = w ? w.id : null;
    var lim = w ? parseMax(w.tags) : null;
    out = { lim: lim && lim.v ? lim.v : null, none: !!(lim && lim.none), road: w ? [w.tags.ref, w.tags.name].filter(Boolean).join(' · ') : '', kmh: kmh };
    LimitLog.sample(f, out.lim, out.road, kmh, tol);
  }
  return {
    // для сторінок із власним GPS (Панель): передають кожну позицію сюди
    feed: function (f) {
      var h = f.hdg;
      if (h == null && prev && OSM.hav(prev.lat, prev.lon, f.lat, f.lon) > 4) { h = OSM.bearing(prev.lat, prev.lon, f.lat, f.lon); prev = { lat: f.lat, lon: f.lon }; }
      else if (h == null && !prev) prev = { lat: f.lat, lon: f.lon };
      cur = { t: f.t, lat: f.lat, lon: f.lon, spd: f.spd, hdg: h != null ? h : (cur && cur.hdg) };
      if (!started) this.start();
    },
    start: function () { if (started) return; started = true; setInterval(tick, 1000); },
    last: function () { return out; },
    parseMax: parseMax
  };
})();
