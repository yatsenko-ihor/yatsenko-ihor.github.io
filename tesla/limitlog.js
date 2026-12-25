// Журнал перевищень: накопичує по днях час руху з відомим лімітом і час понад ліміт. Дані для сторінки «Перевищення».
var LimitLog = (function () {
  'use strict';
  var KEY = 'tt-over', last = 0, ev = null, data = null, saveAt = 0;
  function load() { if (data) return data; try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!data || !data.days) data = { days: {}, events: [] }; return data; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} saveAt = Date.now(); }
  function day(t) { var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function endEvent() {
    if (ev && ev.dur >= 5) { var d = load(); d.events.unshift({ ts: ev.ts, dur: Math.round(ev.dur), max: Math.round(ev.max), lim: ev.lim, road: ev.road, lat: ev.lat, lon: ev.lon }); d.events = d.events.slice(0, 120); }
    ev = null;
  }
  window.addEventListener('pagehide', function () { endEvent(); if (data) save(); });
  return {
    // f — позиція, lim — ліміт (км/год) або null, kmh — швидкість, tol — допуск
    sample: function (f, lim, road, kmh, tol) {
      var now = Date.now(), dt = last ? Math.min(3, (now - last) / 1000) : 0; last = now;
      if (!f || kmh < 5 || !lim || !dt) { if (ev && (!lim || kmh < 5)) endEvent(); return; }
      var d = load(), k = day(now), r = d.days[k] || (d.days[k] = { t: 0, o: 0, max: 0 });
      r.t += dt;
      if (kmh > lim + (tol || 0)) {
        r.o += dt; if (kmh - lim > r.max) r.max = Math.round(kmh - lim);
        if (!ev) ev = { ts: now, dur: 0, max: 0, lim: lim, road: road || '', lat: f.lat, lon: f.lon };
        ev.dur += dt; if (kmh - lim > ev.max) { ev.max = kmh - lim; ev.lat = f.lat; ev.lon = f.lon; }
      } else endEvent();
      if (now - saveAt > 10000) save();
    },
    get: load, day: day
  };
})();
