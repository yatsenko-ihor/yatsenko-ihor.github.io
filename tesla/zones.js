// Геозони: перевірка входу/виходу на кожній позиції GPS, виклик вебхука, журнал подій.
// Працює на будь-якій сторінці тулбокса, де підключено цей файл і є GPS.
var Zones = (function () {
  'use strict';
  var KEY = 'tt-zones', STATE = 'tt-zones-state', LOG = 'tt-zones-log';
  var subs = [];

  function read(k, def) { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function hav(a, b, c, d) {
    var r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    var s = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
    return 2 * 6371000 * Math.asin(Math.sqrt(s));
  }
  function toast(text) {
    var d = document.createElement('div');
    d.textContent = text;
    d.style.cssText = 'position:fixed;left:50%;top:74px;transform:translateX(-50%);background:var(--accent);color:var(--on-accent);' +
      'font:600 18px system-ui,sans-serif;padding:14px 22px;border-radius:12px;z-index:99;box-shadow:0 6px 24px rgba(0,0,0,.5)';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 7000);
  }
  function addLog(entry) {
    var l = read(LOG, []);
    l.unshift(entry);
    write(LOG, l.slice(0, 40));
    subs.forEach(function (f) { f(); });
    return entry;
  }
  function setHook(id, status) {
    var l = read(LOG, []);
    l.forEach(function (e) { if (e.id === id) e.hook = status; });
    write(LOG, l);
    subs.forEach(function (f) { f(); });
  }
  // kind: 'in' | 'out'
  function fire(z, kind, test) {
    var url = kind === 'in' ? z.urlIn : z.urlOut;
    var e = addLog({ id: Date.now() + Math.random(), t: Date.now(), name: z.name, kind: kind, test: !!test, hook: url ? 'wait' : 'none' });
    toast((kind === 'in' ? 'Вʼїзд: ' : 'Виїзд: ') + z.name);
    if (!url) return;
    // no-cors: відповідь прочитати не можна, тож «ok» означає лише, що запит пішов у мережу
    fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ zone: z.name, event: kind === 'in' ? 'enter' : 'exit' }) })
      .then(function () { setHook(e.id, 'ok'); }, function () { setHook(e.id, 'fail'); });
  }
  function check(f) {
    if (f.acc > 100) return;
    var zones = read(KEY, []);
    if (!zones.length) return;
    var st = read(STATE, { t: 0, in: {} });
    if (f.t - st.t > 600000) st.in = {};          // давно не перевіряли — стан невідомий, не стріляємо
    zones.forEach(function (z) {
      var d = hav(z.lat, z.lon, f.lat, f.lon), was = st.in[z.id];
      if (was === undefined) st.in[z.id] = d <= z.r;
      else if (!was && d <= z.r) { st.in[z.id] = true; fire(z, 'in'); }
      else if (was && d > z.r * 1.25 + 10) { st.in[z.id] = false; fire(z, 'out'); }
    });
    st.t = f.t;
    write(STATE, st);
  }
  return {
    check: check, fire: fire, hav: hav,
    list: function () { return read(KEY, []); },
    save: function (l) { write(KEY, l); },
    log: function () { return read(LOG, []); },
    clearLog: function () { write(LOG, []); subs.forEach(function (f) { f(); }); },
    inside: function (id) { return read(STATE, { in: {} }).in[id]; },
    onChange: function (f) { subs.push(f); }
  };
})();
