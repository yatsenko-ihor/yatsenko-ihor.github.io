// Спільні запити до Overpass (OpenStreetMap) і геометрія для сторінок тулбокса.
var OSM = (function () {
  'use strict';
  var EP = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'], ep = 0, cache = {};
  var R = 6371000, rad = Math.PI / 180;
  function q(query, opt) {
    opt = opt || {};
    var key = opt.key;
    if (key && cache[key] && Date.now() - cache[key].t < (opt.ttl || 600000)) return Promise.resolve(cache[key].j);
    function go(n) {
      var c = new AbortController(), tm = setTimeout(function () { c.abort(); }, opt.timeout || 25000);
      return fetch(EP[ep], { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(query), signal: c.signal })
        .then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .catch(function (e) { clearTimeout(tm); ep = (ep + 1) % EP.length; if (n > 0) return go(n - 1); throw e; });
    }
    return go(1).then(function (j) { if (key) cache[key] = { t: Date.now(), j: j }; return j; });
  }
  // точка на відстані d метрів за курсом b градусів
  function dest(lat, lon, b, d) {
    var dr = d / R, br = b * rad, la = lat * rad, lo = lon * rad;
    var la2 = Math.asin(Math.sin(la) * Math.cos(dr) + Math.cos(la) * Math.sin(dr) * Math.cos(br));
    var lo2 = lo + Math.atan2(Math.sin(br) * Math.sin(dr) * Math.cos(la), Math.cos(dr) - Math.sin(la) * Math.sin(la2));
    return { lat: la2 / rad, lon: lo2 / rad };
  }
  function hav(a, b, c, d) {
    var x = (c - a) * rad, y = (d - b) * rad;
    var s = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(y / 2) * Math.sin(y / 2);
    return 2 * R * Math.asin(Math.sqrt(s));
  }
  function bearing(a, b, c, d) {
    var y = Math.sin((d - b) * rad) * Math.cos(c * rad);
    var x = Math.cos(a * rad) * Math.sin(c * rad) - Math.sin(a * rad) * Math.cos(c * rad) * Math.cos((d - b) * rad);
    return (Math.atan2(y, x) / rad + 360) % 360;
  }
  // найближча відстань від точки до ламаної (метри) і довжина ламаної
  function distToLine(lat, lon, g) {
    var kx = 111320 * Math.cos(lat * rad), ky = 110540, best = Infinity;
    for (var j = 1; j < g.length; j++) {
      var ax = (g[j - 1].lon - lon) * kx, ay = (g[j - 1].lat - lat) * ky, bx = (g[j].lon - lon) * kx, by = (g[j].lat - lat) * ky;
      var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy, t = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
      var px = ax + t * dx, py = ay + t * dy, d = Math.sqrt(px * px + py * py);
      if (d < best) best = d;
    }
    return best;
  }
  function length(g) { var s = 0; for (var j = 1; j < g.length; j++) s += hav(g[j - 1].lat, g[j - 1].lon, g[j].lat, g[j].lon); return s; }
  function angDiff(a, b) { return Math.abs(((a - b) % 360 + 540) % 360 - 180); }
  function center(el) { return el.lat != null ? { lat: el.lat, lon: el.lon } : el.center ? { lat: el.center.lat, lon: el.center.lon } : null; }
  return { q: q, dest: dest, hav: hav, bearing: bearing, distToLine: distToLine, length: length, angDiff: angDiff, center: center };
})();
