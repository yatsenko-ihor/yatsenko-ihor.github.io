// Спільний GPS для сторінок тулбокса: одна підписка, розрахунок швидкості й курсу, демо-режим (?demo).
var Geo = (function () {
  'use strict';
  var DEMO = /[?&]demo/.test(location.search);
  var subs = [], errs = [], fix = null, ref = null, derived = 0, hdg = null, watchId = null;
  var R = 6371000, rad = Math.PI / 180;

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
  var savedAt = 0;
  function feed(c) {
    var t = Date.now();
    if (t - savedAt > 60000 && isFinite(c.latitude)) { savedAt = t; try { localStorage.setItem('tt-lastfix', JSON.stringify({ lat: +c.latitude.toFixed(3), lon: +c.longitude.toFixed(3), t: t })); } catch (e) {} }
    if (!ref) ref = { t: t, lat: c.latitude, lon: c.longitude };
    else if (t - ref.t >= 1000) {
      var d = hav(ref.lat, ref.lon, c.latitude, c.longitude);
      derived = d < 1.5 ? 0 : d / ((t - ref.t) / 1000);
      if (d >= 4 && (c.heading == null || isNaN(c.heading))) hdg = bearing(ref.lat, ref.lon, c.latitude, c.longitude);
      ref = { t: t, lat: c.latitude, lon: c.longitude };
    }
    var spd = (c.speed != null && !isNaN(c.speed)) ? c.speed : derived;
    if (c.heading != null && !isNaN(c.heading) && spd > 1) hdg = c.heading;
    fix = { t: t, lat: c.latitude, lon: c.longitude, alt: c.altitude, acc: c.accuracy, spd: spd, hdg: hdg };
    if (window.Zones) Zones.check(fix);
    if (window.Share) Share.push(fix);
    subs.forEach(function (f) { try { f(fix); } catch (e) { console.error(e); } });
  }
  function fail(msg) { errs.forEach(function (f) { f(msg); }); }
  function start() {
    if (DEMO) {
      var m = /[?&]demo=(-?[\d.]+),(-?[\d.]+)/.exec(location.search);
      var k = 0, lat = m ? +m[1] : 50.0, lon = m ? +m[2] : 8.0;
      setInterval(function () {
        k++;
        var v = (Math.sin(k / 40) + 1) * 16 + 3, a = k / 60;
        lat += v * 0.5 / 111320 * Math.cos(a);
        lon += v * 0.5 / (111320 * Math.cos(lat * rad)) * Math.sin(a);
        feed({ latitude: lat, longitude: lon, accuracy: 3, altitude: 120, speed: v, heading: ((a / rad) % 360 + 360) % 360 });
      }, 500);
      return;
    }
    if (!navigator.geolocation) { fail('Геолокація не підтримується'); return; }
    if (watchId != null) navigator.geolocation.clearWatch(watchId);
    watchId = navigator.geolocation.watchPosition(function (p) { feed(p.coords); }, function (e) {
      fail(['', 'Доступ до геолокації заборонено', 'Позиція недоступна', 'GPS не відповідає'][e.code] || e.message);
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
  }
  return {
    DEMO: DEMO, start: start, hav: hav, bearing: bearing,
    on: function (f) { subs.push(f); },
    onError: function (f) { errs.push(f); },
    last: function () { return fix; },
    fmtDist: function (m) { if (window.TTPref) return TTPref.dist(m); return m < 950 ? Math.round(m / 10) * 10 + ' м' : (m / 1000).toFixed(m < 9950 ? 1 : 0).replace('.', ',') + ' км'; }
  };
})();
