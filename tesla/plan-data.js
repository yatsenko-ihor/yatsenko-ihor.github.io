// Єдине місце, звідки планувальник бере дані. Сторінка сама нічого не завантажує, лише викликає PlanData.
// Два режими: ручний (позиція з GPS браузера, заряд користувач вводить сам) і Tesla Fleet API через проксі
// з папки worker/ (заряд і позиція авто). Маршрут з OSRM, зарядки з Overpass (OpenStreetMap). Демо-дані: ?mock (не ?demo, це GPS у geo.js).
var PlanData = (function () {
  'use strict';
  var DEMO = /[?&]mock/.test(location.search);
  var OSRM = 'https://router.project-osrm.org/route/v1/driving/';
  var ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
  var ep = 0, CORRIDOR = 3000;       // зарядки не далі 3 км від маршруту
  function later(fn) { return new Promise(function (resolve) { setTimeout(function () { resolve(fn()); }, 150); }); }
  function fail(msg) { return Promise.reject(new Error(msg)); }

  // відстань у метрах (власна, щоб не залежати від geo.js)
  function hav(a, b, c, d) {
    var R = 6371000, r = Math.PI / 180, dLat = (c - a) * r, dLon = (d - b) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }

  var FRA = { name: 'Frankfurt', lat: 50.1109, lon: 8.6821 };
  var TRIPS = [
    { id: 'fra-ber', from: FRA, to: { name: 'Berlin', lat: 52.5200, lon: 13.4050 }, distKm: 550, durMin: 320 },
    { id: 'fra-muc', from: FRA, to: { name: 'München', lat: 48.1351, lon: 11.5820 }, distKm: 395, durMin: 235 },
    { id: 'fra-ham', from: FRA, to: { name: 'Hamburg', lat: 53.5511, lon: 9.9937 }, distKm: 495, durMin: 290 }
  ];

  // Координати наближені й вигадані для демо. Формат: [id, назва, оператор, широта, довгота, кВт, місць, tesla, км, об'їзд хв]
  var SITES = {
    'fra-ber': [
      ['b1', 'Gießen', 'Ionity', 50.60, 8.70, 350, 8, false, 62, 3],
      ['b2', 'Alsfeld', 'Tesla', 50.75, 9.27, 250, 16, true, 112, 2],
      ['b3', 'Bad Hersfeld', 'Tesla', 50.87, 9.70, 250, 20, true, 150, 2],
      ['b4', 'Kassel', 'EnBW', 51.32, 9.48, 300, 10, false, 205, 4],
      ['b5', 'Göttingen', 'Tesla', 51.53, 9.93, 250, 24, true, 255, 1],
      ['b6', 'Hildesheim', 'Aral pulse', 52.15, 9.95, 150, 6, false, 315, 5],
      ['b7', 'Braunschweig', 'Tesla', 52.27, 10.52, 250, 16, true, 365, 3],
      ['b8', 'Magdeburg', 'Ionity', 52.13, 11.63, 350, 12, false, 425, 2],
      ['b9', 'Brandenburg', 'Tesla', 52.41, 12.55, 250, 12, true, 490, 4]
    ],
    'fra-muc': [
      ['m1', 'Darmstadt', 'EnBW', 49.87, 8.65, 200, 8, false, 35, 3],
      ['m2', 'Wertheim', 'Tesla', 49.76, 9.52, 250, 12, true, 100, 2],
      ['m3', 'Würzburg', 'Tesla', 49.79, 9.95, 250, 20, true, 140, 1],
      ['m4', 'Feuchtwangen', 'Ionity', 49.17, 10.33, 350, 8, false, 195, 4],
      ['m5', 'Ansbach', 'Aral pulse', 49.30, 10.57, 150, 6, false, 245, 5],
      ['m6', 'Nürnberg Süd', 'Tesla', 49.38, 11.10, 250, 24, true, 280, 2],
      ['m7', 'Ingolstadt', 'Tesla', 48.77, 11.42, 250, 16, true, 330, 3],
      ['m8', 'Allershausen', 'EnBW', 48.43, 11.58, 300, 10, false, 365, 3]
    ],
    'fra-ham': [
      ['h1', 'Gießen Nord', 'Tesla', 50.62, 8.67, 250, 12, true, 60, 2],
      ['h2', 'Alsfeld', 'EnBW', 50.75, 9.27, 200, 8, false, 112, 3],
      ['h3', 'Kassel Ost', 'Tesla', 51.30, 9.55, 250, 20, true, 175, 1],
      ['h4', 'Göttingen', 'Ionity', 51.53, 9.93, 350, 8, false, 225, 4],
      ['h5', 'Northeim', 'Tesla', 51.70, 9.98, 250, 12, true, 262, 2],
      ['h6', 'Hannover Süd', 'Aral pulse', 52.33, 9.80, 150, 6, false, 325, 5],
      ['h7', 'Hannover Nord', 'Tesla', 52.50, 9.75, 250, 16, true, 350, 3],
      ['h8', 'Soltau', 'Tesla', 52.98, 9.83, 250, 12, true, 410, 2],
      ['h9', 'Hamburg Süd', 'Ionity', 53.40, 9.98, 350, 10, false, 470, 6]
    ]
  };

  // ---- маршрут ----
  // проріджує лінію: сусідні точки не ближче ~300 м, перша й остання лишаються
  function decimate(pts) {
    var out = [pts[0]], last = pts[0], i;
    for (i = 1; i < pts.length - 1; i++) {
      if (hav(last[0], last[1], pts[i][0], pts[i][1]) >= 300) { out.push(pts[i]); last = pts[i]; }
    }
    var end = pts[pts.length - 1];
    if (out.length > 1 && hav(last[0], last[1], end[0], end[1]) < 300) out.pop();
    out.push(end);
    return out;
  }
  function buildRoute(pts, distM, durS) {
    var line = decimate(pts), cum = [0], i;
    for (i = 1; i < line.length; i++) cum.push(cum[i - 1] + hav(line[i - 1][0], line[i - 1][1], line[i][0], line[i][1]) / 1000);
    var distKm = distM / 1000, total = cum[cum.length - 1];
    if (total > 0) for (i = 0; i < cum.length; i++) cum[i] = cum[i] * distKm / total;
    return { distKm: distKm, durMin: durS / 60, line: line, cum: cum };
  }
  function route(from, to) {
    if (DEMO) {
      return later(function () {
        var t = TRIPS[0], i;
        for (i = 0; i < TRIPS.length; i++) if (TRIPS[i].to.lat === to.lat && TRIPS[i].to.lon === to.lon) t = TRIPS[i];
        return { distKm: t.distKm, durMin: t.durMin, line: [[t.from.lat, t.from.lon], [t.to.lat, t.to.lon]], cum: [0, t.distKm], mockId: t.id };
      });
    }
    var u = OSRM + from.lon.toFixed(5) + ',' + from.lat.toFixed(5) + ';' + to.lon.toFixed(5) + ',' + to.lat.toFixed(5) + '?overview=full&geometries=geojson';
    return fetch(u).then(function (r) { return r.json(); }, function () { throw new Error('Не вдалося зв\'язатися з сервером маршрутів. Перевір інтернет.'); })
      .then(function (j) {
        if (j.code !== 'Ok' || !j.routes || !j.routes[0]) throw new Error(j.code === 'NoRoute' ? 'Дорогами до цього місця маршруту немає.' : 'Сервер маршрутів не зміг побудувати маршрут.');
        var r0 = j.routes[0], c = r0.geometry && r0.geometry.coordinates;
        if (!c || c.length < 2) throw new Error('Сервер маршрутів повернув порожній маршрут.');
        return buildRoute(c.map(function (p) { return [p[1], p[0]]; }), r0.distance, r0.duration);
      });
  }

  // ---- зарядки ----
  // Сервери Overpass часто перевантажені (502/429), тому три спроби з паузою й зміною дзеркала
  function overpass(q, attempt) {
    return fetch(ENDPOINTS[ep], { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function () {
        ep = (ep + 1) % ENDPOINTS.length;
        if (attempt >= 2) throw new Error('Сервер карти зараз перевантажений, зарядки отримати не вдалося. Спробуй ще раз за хвилину.');
        return new Promise(function (resolve) { setTimeout(resolve, 3000 * (attempt + 1)); }).then(function () { return overpass(q, attempt + 1); });
      });
  }
  function parseCharger(el) {
    var t = el.tags || {}, lat = el.lat != null ? el.lat : el.center && el.center.lat, lon = el.lon != null ? el.lon : el.center && el.center.lon;
    if (lat == null || lon == null) return null;
    if (t.access === 'private' || t.access === 'no' || t.access === 'customers') return null;
    var kw = 0, tesla = false;
    Object.keys(t).forEach(function (k) {
      var m = /^socket:([a-z0-9_]+)(:output)?$/.exec(k);
      if (!m) return;
      if (m[2]) {
        var n = parseFloat(String(t[k]).replace(',', '.'));
        if (!isNaN(n)) { if (/\bW\b/.test(t[k]) && !/kW/i.test(t[k])) n /= 1000; if (n > kw) kw = n; }
      } else if (m[1] === 'tesla_supercharger' && t[k] !== 'no') tesla = true;
    });
    if (/tesla/i.test((t.operator || '') + ' ' + (t.brand || '') + ' ' + (t.network || ''))) tesla = true;
    var guess = false;
    if (!(kw > 0)) { kw = tesla ? 250 : 150; guess = true; }
    else if (kw < 100) return null;
    var cap = /^\d+$/.test(String(t.capacity || '')) ? +t.capacity : null;
    return { id: el.type + el.id, title: t.name || (tesla ? 'Tesla Supercharger' : t.operator || t.brand || t.network || 'Швидка зарядка'),
      operator: t.operator || t.brand || t.network || '', lat: lat, lon: lon, kw: Math.round(kw), kwGuess: guess, stalls: cap, tesla: tesla };
  }
  // найближча точка лінії (відрізок): км уздовж маршруту й відстань у метрах
  function project(r, lat, lon) {
    var k = Math.cos(lat * Math.PI / 180), best = Infinity, bestKm = 0, i;
    for (i = 0; i + 1 < r.line.length; i++) {
      var ax = (r.line[i][1] - lon) * k * 111320, ay = (r.line[i][0] - lat) * 110574;
      var bx = (r.line[i + 1][1] - lon) * k * 111320, by = (r.line[i + 1][0] - lat) * 110574;
      var dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy, u = len2 > 0 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2)) : 0;
      var px = ax + u * dx, py = ay + u * dy, d = Math.sqrt(px * px + py * py);
      if (d < best) { best = d; bestKm = r.cum[i] + u * (r.cum[i + 1] - r.cum[i]); }
    }
    return { km: bestKm, d: best };
  }
  // Прямокутники вздовж маршруту (кожні ~25 км) із запасом ~4 км: такий запит для сервера значно легший за коридор уздовж лінії
  function boxes(r) {
    var SEG = 25, PAD = 0.04, out = [], s = 90, w = 180, n = -90, e = -180, start = 0, i, p, k;
    for (i = 0; i < r.line.length; i++) {
      p = r.line[i];
      s = Math.min(s, p[0]); n = Math.max(n, p[0]); w = Math.min(w, p[1]); e = Math.max(e, p[1]);
      if (r.cum[i] - start >= SEG || i === r.line.length - 1) {
        k = PAD / Math.max(0.2, Math.cos(p[0] * Math.PI / 180));
        out.push([(s - PAD).toFixed(3), (w - k).toFixed(3), (n + PAD).toFixed(3), (e + k).toFixed(3)].join(','));
        s = n = p[0]; w = e = p[1]; start = r.cum[i];
      }
    }
    return out;
  }
  function chargers(r) {
    if (DEMO) {
      return later(function () {
        return (SITES[r.mockId] || []).map(function (s) {
          var tesla = s[7];
          return { id: s[0], title: (tesla ? 'Supercharger ' : s[2] + ' ') + s[1], operator: s[2], lat: s[3], lon: s[4], kw: s[5], kwGuess: false, stalls: s[6], tesla: tesla, km: s[8], detourMin: s[9] };
        });
      });
    }
    var q = '[out:json][timeout:40];(' + boxes(r).map(function (b) {
      return 'nwr[amenity=charging_station]["socket:type2_combo"](' + b + ');nwr[amenity=charging_station]["socket:tesla_supercharger"](' + b + ');';
    }).join('') + ');out center tags 3000;';
    return overpass(q, 0).then(function (j) {
      var seen = {}, list = [];
      (j.elements || []).forEach(function (el) {
        var c = parseCharger(el);
        if (!c || seen[c.id]) return;
        seen[c.id] = true;
        var p = project(r, c.lat, c.lon);
        if (p.d > CORRIDOR || p.km < 2 || p.km > r.distKm - 2) return;
        c.km = p.km; c.detourMin = Math.max(1, Math.round(2 * p.d / 1000 / 0.6));
        list.push(c);
      });
      list.sort(function (a, b) { return a.km - b.km; });
      var out = [];
      list.forEach(function (c) {
        var prev = out[out.length - 1];
        if (prev && prev.tesla === c.tesla && hav(prev.lat, prev.lon, c.lat, c.lon) < 400) {
          var stalls = prev.stalls != null && c.stalls != null ? prev.stalls + c.stalls : (prev.stalls != null ? prev.stalls : c.stalls);
          var keep = c.kw > prev.kw ? c : prev;
          keep.stalls = stalls;
          out[out.length - 1] = keep;
        } else out.push(c);
      });
      return out;
    });
  }

  // ---- Tesla Fleet API через проксі (папка worker/) ----
  // Налаштування в localStorage 'tt-fleet': { url, key, on }. Кожен запит до проксі платний, тому викликати лише за дією користувача.
  function normUrl(u) {
    u = String(u == null ? '' : u).trim();
    if (!/^https:\/\/[^\s\/]+/i.test(u)) return '';
    return u.replace(/\/+$/, '');
  }
  function fleet() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem('tt-fleet')); } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    return { url: normUrl(s.url), key: typeof s.key === 'string' ? s.key.trim() : '', on: s.on === true };
  }
  function setFleet(cfg) {
    var c = { url: normUrl(cfg && cfg.url), key: cfg && typeof cfg.key === 'string' ? cfg.key.trim() : '', on: !!(cfg && cfg.on) };
    try { localStorage.setItem('tt-fleet', JSON.stringify(c)); } catch (e) {}
    return c;
  }
  function fleetOn() { var f = fleet(); return !!(f.on && f.url && f.key); }
  // запит до проксі; помилки з короткими українськими текстами
  function proxy(method, path, body) {
    var f = fleet(), init = { method: method, headers: { Authorization: 'Bearer ' + f.key } };
    if (body) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
    return fetch(f.url + path, init).then(function (r) {
      return r.json().then(function (j) { return { status: r.status, j: j || {} }; }, function () { return { status: r.status, j: {} }; });
    }, function () { throw new Error('Проксі недоступний. Перевір адресу й інтернет.'); }).then(function (x) {
      if (x.status === 401) throw new Error('Ключ не підійшов.');
      if (x.status === 409) throw new Error('Проксі ще не прив\'язаний до акаунта Tesla. Відкрий його адресу /auth/start.');
      if (x.status === 429) throw new Error('Забагато запитів. Спробуй за хвилину.');
      if (x.status < 200 || x.status >= 300 || x.j.ok === false) throw new Error('Проксі відповів помилкою (' + x.status + (x.j.error ? ', ' + x.j.error : '') + ').');
      return x.j;
    });
  }
  function car() {
    if (!fleetOn()) return later(function () { return { name: 'Model Y Long Range', kwh: 75, whkm: 190, soc: null, source: 'manual' }; });
    return proxy('GET', '/car').then(function (j) {
      var on = j.online === true;
      return { name: 'Model Y Long Range', kwh: 75, whkm: 190, soc: on && typeof j.soc === 'number' ? j.soc : null,
        lat: on && typeof j.lat === 'number' ? j.lat : null, lon: on && typeof j.lon === 'number' ? j.lon : null,
        dest: on && j.dest && typeof j.dest.lat === 'number' && typeof j.dest.lon === 'number' ? j.dest : null,
        online: on, source: 'fleet' };
    });
  }
  // надсилає зупинку в навігацію авто; без Tesla-режиму нічого не робить
  function sendStop(place) {
    if (!fleetOn()) return Promise.resolve({ sent: false });
    return proxy('POST', '/nav', { title: place.title, lat: place.lat, lon: place.lon }).then(function (j) {
      if (j.ok && j.result) return { sent: true };
      throw new Error(j.reason ? 'Авто не прийняло точку: ' + j.reason : 'Авто не прийняло точку.');
    });
  }

  return {
    DEMO: DEMO,
    trips: function () { return later(function () { return TRIPS.slice(); }); },
    route: route,
    chargers: chargers,
    fleet: fleet, setFleet: setFleet, fleetOn: fleetOn, normUrl: normUrl,
    car: car,
    sendStop: sendStop
  };
})();
