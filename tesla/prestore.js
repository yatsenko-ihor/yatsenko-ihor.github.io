// Сховище даних, завантажених наперед для маршруту («Завантаження маршруту наперед»). Сторінки беруть звідси, коли немає мережі.
var PreStore = (function () {
  'use strict';
  var KEY = 'tt-pre', mem = null;
  function load() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} return mem || (mem = null); }
  function rad(x) { return x * Math.PI / 180; }
  function hav(a, b, c, d) { var x = rad(c - a), y = rad(d - b), s = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(y / 2) * Math.sin(y / 2); return 12742000 * Math.asin(Math.sqrt(s)); }
  return {
    get: load,
    save: function (obj) { mem = obj; try { localStorage.setItem(KEY, JSON.stringify(obj)); return true; } catch (e) { return false; } },
    clear: function () { mem = null; try { localStorage.removeItem(KEY); } catch (e) {} },
    // елементи категорії в радіусі r метрів (формат як у відповіді Overpass: tags + lat/lon)
    near: function (cat, lat, lon, r) {
      var s = load(); if (!s || !s.items || !s.items[cat]) return [];
      return s.items[cat].filter(function (e) { return hav(lat, lon, e.lat, e.lon) <= r; });
    }
  };
})();
