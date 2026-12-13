// Нічний режим: після заходу сонця (за останньою відомою позицією) перемикає темну схему й притемнює екран.
// Справжню яскравість екрана браузер змінити не може, тому притемнення робить напівпрозорий шар поверх сторінки.
var TTNight = (function () {
  'use strict';
  var KEY = 'tt-night', RAD = Math.PI / 180, state = null, timer = null;
  function cfg() {
    var c = {};
    try { c = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    return { mode: /^(off|auto|on)$/.test(c.mode) ? c.mode : 'off', dim: Math.max(0, Math.min(60, +c.dim >= 0 ? +c.dim : 30)), theme: c.theme !== false };
  }
  function where() {
    try { var f = JSON.parse(localStorage.getItem('tt-lastfix')); if (f && isFinite(f.lat) && isFinite(f.lon)) return f; } catch (e) {}
    return { lat: 50, lon: 10, approx: true };
  }
  // положення Сонця: час сходу/заходу для кута alt (градуси, -3 це початок сутінків)
  function sun(lat, lon, ms, alt) {
    var d = ms / 86400000 + 2440587.5 - 2451545.0, n = Math.round(d + lon / 360), js = n - lon / 360;
    var M = (357.5291 + 0.98560028 * js) % 360, s = Math.sin, C = 1.9148 * s(M * RAD) + 0.02 * s(2 * M * RAD) + 0.0003 * s(3 * M * RAD);
    var L = (M + C + 180 + 102.9372) % 360, tr = 2451545.0 + js + 0.0053 * s(M * RAD) - 0.0069 * s(2 * L * RAD);
    var dec = Math.asin(s(L * RAD) * s(23.44 * RAD)), cosH = (s(alt * RAD) - s(lat * RAD) * s(dec)) / (Math.cos(lat * RAD) * Math.cos(dec));
    var toMs = function (j) { return (j - 2440587.5) * 86400000; };
    if (cosH > 1) return { polar: 'night', noon: toMs(tr) };
    if (cosH < -1) return { polar: 'day', noon: toMs(tr) };
    var H = Math.acos(cosH) / RAD / 360;
    return { rise: toMs(tr - H), set: toMs(tr + H), noon: toMs(tr) };
  }
  function evaluate() {
    var c = cfg(), now = Date.now(), w = where(), night;
    if (c.mode === 'on') night = true;
    else if (c.mode === 'off') night = false;
    else { var s = sun(w.lat, w.lon, now, -3); night = s.polar ? s.polar === 'night' : (now < s.rise || now > s.set); }
    return { night: night, cfg: c };
  }
  function paint() {
    var e = evaluate(), prev = state; state = e;
    var ov = document.getElementById('tt-night-ov');
    if (document.body) {
      if (!ov) { ov = document.createElement('div'); ov.id = 'tt-night-ov'; ov.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;pointer-events:none;background:#000;opacity:0;transition:opacity 1.2s'; document.body.appendChild(ov); }
      ov.style.opacity = e.night ? String(e.cfg.dim / 100) : '0';
    }
    if (window.TTTheme && (!prev || prev.night !== e.night || prev.cfg.theme !== e.cfg.theme)) TTTheme.refresh();
  }
  function start() { paint(); if (!timer) timer = setInterval(paint, 60000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === 'tt-lastfix') paint(); });
  return {
    cfg: cfg,
    set: function (o) { var n = cfg(); for (var k in o) n[k] = o[k]; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch (e) {} paint(); },
    active: function () { return evaluate().night; },
    dark: function () { var e = evaluate(); return e.night && e.cfg.theme; },
    refresh: paint,
    // наступна зміна день/ніч для підпису на сторінці «Вигляд»
    info: function () {
      var w = where(), now = Date.now(), s = sun(w.lat, w.lon, now, -3), c = cfg();
      if (s.polar) return { text: s.polar === 'night' ? 'Полярна ніч: сонце не сходить.' : 'Полярний день: сутінків немає.', approx: !!w.approx };
      var nxt = now < s.rise ? s.rise : now > s.set ? s.rise + 86400000 : s.set, d = new Date(nxt), p = function (n) { return (n < 10 ? '0' : '') + n; };
      return { text: (evaluate().night ? 'Зараз ніч. Світанок близько ' : 'Зараз день. Сутінки близько ') + p(d.getHours()) + ':' + p(d.getMinutes()) + '.', approx: !!w.approx };
    }
  };
})();

// Вигляд тулбокса: темна/світла схема й колір акценту. Підключається в <head>, щоб сторінка одразу малювалась у потрібних кольорах.
// Налаштування лежать у localStorage цього пристрою (ключ tt-theme): { mode: 'dark' | 'light' | 'auto', accent: '#rrggbb' }.
var TTTheme = (function () {
  'use strict';
  var KEY = 'tt-theme', DEF = { mode: 'dark', accent: '#3dd6c6' };
  var DARK = { bg: '#0f1115', card: '#181b22', line: '#2a2f3a', text: '#eef0f5', dim: '#8f97aa', faint: '#566074',
    btn: '#232834', 'btn-active': '#2e3545', ok: '#2fbf8f', warn: '#e0a83a', rec: '#ef5a6f', info: '#6db7ff' };
  var LIGHT = { bg: '#f1f3f7', card: '#ffffff', line: '#d3d9e4', text: '#151923', dim: '#596273', faint: '#9da6b7',
    btn: '#e3e7ef', 'btn-active': '#d2d8e4', ok: '#1c8a63', warn: '#946300', rec: '#cf3a50', info: '#1f6fc4' };
  var cur = {}, mode = 'dark';

  function load() {
    var c = null;
    try { c = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    c = c || {};
    return { mode: /^(dark|light|auto)$/.test(c.mode) ? c.mode : DEF.mode, accent: /^#[0-9a-f]{6}$/i.test(c.accent) ? c.accent.toLowerCase() : DEF.accent };
  }
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function hex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  // відносна яскравість 0..1 (WCAG)
  function lum(h) {
    var a = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function apply() {
    var c = load(), root = document.documentElement, st = root.style;
    mode = c.mode;
    if (mode === 'auto') mode = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    if (window.TTNight && TTNight.dark()) mode = 'dark';
    if (root.hasAttribute('data-force-dark')) mode = 'dark';       // сторінки-«сцени» (візуалізатор) завжди темні
    var pal = mode === 'light' ? LIGHT : DARK, acc = c.accent, k;
    // на світлому тлі яскравий акцент нечитабельний як текст, тому затемнюємо його до прийнятного контрасту
    if (mode === 'light') { var n = 0; while (lum(acc) > 0.3 && n++ < 12) acc = hex(rgb(acc).map(function (v) { return v * 0.88; })); }
    cur = {};
    for (k in pal) { st.setProperty('--' + k, pal[k]); cur[k] = pal[k]; }
    cur.accent = acc; cur['on-accent'] = lum(acc) > 0.32 ? '#0b1220' : '#ffffff';
    st.setProperty('--accent', cur.accent); st.setProperty('--on-accent', cur['on-accent']);
    root.setAttribute('data-theme', mode);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', pal.bg);
  }
  apply();
  if (window.matchMedia) { try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', apply); } catch (e) {} }
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(); });

  return {
    get: load,
    refresh: apply,
    set: function (c) { var o = load(); if (c.mode) o.mode = c.mode; if (c.accent) o.accent = c.accent; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} apply(); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} apply(); },
    mode: function () { return mode; },
    // кольори для canvas, де CSS-змінні не працюють
    c: function (name) { return cur[name]; },
    alpha: function (name, a) { var v = rgb(cur[name]); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; }
  };
})();

// Мова й одиниці. Лежать тут, бо theme.js підключається в <head> усіх сторінок авто.
var TTPref = (function () {
  'use strict';
  var KEY = 'tt-prefs', cur = null;
  function load() {
    var c = {};
    try { c = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    return { lang: /^(uk|de|en)$/.test(c.lang) ? c.lang : 'uk', dist: c.dist === 'mi' ? 'mi' : 'km', temp: c.temp === 'F' ? 'F' : 'C' };
  }
  cur = load();
  document.documentElement.setAttribute('lang', cur.lang);
  window.addEventListener('storage', function (e) { if (e.key === KEY) cur = load(); });
  function r1(v) { return (Math.round(v * 10) / 10).toString().replace('.', ','); }
  var U = {
    km: { uk: 'км', de: 'km', en: 'km' }
  };
  return {
    get: function () { return cur; },
    set: function (o) {
      var n = load(); for (var k in o) n[k] = o[k];
      try { localStorage.setItem(KEY, JSON.stringify(n)); } catch (e) {}
      cur = load();
    },
    lang: function () { return cur.lang; },
    // відстань у метрах → текст
    dist: function (m) {
      if (cur.dist === 'mi') {
        var mi = m / 1609.344;
        if (mi < 0.1) return Math.round(m * 3.28084 / 10) * 10 + ' ft';
        return (mi < 10 ? r1(mi) : Math.round(mi)) + ' mi';
      }
      var u = U.km[cur.lang];
      return m < 950 ? Math.round(m / 10) * 10 + ' ' + (cur.lang === 'uk' ? 'м' : 'm') : (m / 1000).toFixed(m < 9950 ? 1 : 0).replace('.', ',') + ' ' + u;
    },
    // кілометри → текст (для довгих відстаней)
    km: function (km) {
      if (cur.dist === 'mi') return Math.round(km / 1.609344) + ' mi';
      return Math.round(km) + ' ' + U.km[cur.lang];
    },
    speed: function (kmh) { return cur.dist === 'mi' ? Math.round(kmh / 1.609344) : Math.round(kmh); },
    speedUnit: function () { return cur.dist === 'mi' ? 'mph' : (cur.lang === 'uk' ? 'км/год' : 'km/h'); },
    temp: function (c) { return cur.temp === 'F' ? Math.round(c * 9 / 5 + 32) : Math.round(c); },
    tempUnit: function () { return cur.temp === 'F' ? '°F' : '°C'; }
  };
})();

// Спільна оболонка (швидка панель, лічильник відкриттів, переклад, віддалені команди) вантажиться окремо.
(function () {
  function ld() {
    if (document.getElementById('tt-shell')) return;
    var s = document.createElement('script'); s.id = 'tt-shell'; s.src = 'shell.js'; s.async = true;
    (document.body || document.documentElement).appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ld); else ld();
})();
