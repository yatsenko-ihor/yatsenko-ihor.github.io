// Планувальник поїздки: чиста логіка (без DOM), тому однаково працює в браузері й у Node.
// Шукає найшвидший маршрут через зарядки з мінімальним запасом заряду на кожній зарядці й у кінці.
var Plan = (function () {
  'use strict';
  var DEFAULTS = { kwh: 75, whkm: 190, startSoc: 80, minCharger: 25, minDest: 20, maxCharge: 80, overheadMin: 5 };
  var EPS = 1e-9;

  // відсотків заряду на кілометр
  function pctPerKm(car) { var c = car || DEFAULTS; return c.whkm / (c.kwh * 10); }

  // частка пікової потужності залежно від заряду (крива «таперу»)
  function factor(soc) {
    if (soc <= 20) return 1;
    if (soc <= 60) return 1 - (soc - 20) / 40 * 0.55;
    if (soc <= 80) return 0.45 - (soc - 60) / 20 * 0.2;
    return Math.max(0.08, 0.25 - (soc - 80) / 20 * 0.17);
  }

  // хвилини зарядки від fromPct до toPct на станції kw; інтегруємо кроками до 1%
  function chargeMin(fromPct, toPct, kw, car) {
    var c = car || DEFAULTS, kwh = c.kwh || DEFAULTS.kwh, peak = c.peakKw || 250, p = Math.min(kw, peak), min = 0, s = fromPct;
    while (s < toPct - EPS) {
      var step = Math.min(1, toPct - s);
      min += (kwh / 100 * step) / (p * factor(s + step / 2)) * 60;
      s += step;
    }
    return min;
  }

  function solve(route, chargers, opts) {
    var o = opts || {}, car = { kwh: o.kwh || DEFAULTS.kwh, whkm: o.whkm || DEFAULTS.whkm };
    var ppk = pctPerKm(car), overhead = o.overheadMin != null ? o.overheadMin : DEFAULTS.overheadMin;
    var pinSet = {}, i, j, k;
    (o.pins || []).forEach(function (id) { pinSet[id] = true; });
    var list = chargers.filter(function (c) { return !o.onlyTesla || c.tesla || pinSet[c.id]; })
      .sort(function (a, b) { return a.km - b.km; });
    var nodes = [{ km: 0, start: true }];
    list.forEach(function (c) { nodes.push({ km: c.km, c: c, min: o.minCharger, pinned: !!pinSet[c.id] }); });
    nodes.push({ km: route.distKm, dest: true, min: o.minDest });
    var n = nodes.length, labels = new Array(n);
    labels[0] = { time: 0, arrive: o.startSoc, prev: -1 };

    for (i = 0; i < n - 1; i++) {
      var L = labels[i];
      if (!L) continue;
      var ni = nodes[i];
      for (j = i + 1; j < n; j++) {
        var nj = nodes[j], legKm = nj.km - ni.km, need = legKm * ppk, blocked = false;
        for (k = i + 1; k < j; k++) if (nodes[k].pinned && nodes[k].km > ni.km && nodes[k].km < nj.km) { blocked = true; break; }
        if (blocked) break; // далі лише гірше: усі наступні теж перестрибують закріплену зарядку
        var chargeTo, arr, cMin = 0, extra = 0;
        if (ni.start) {
          if (L.arrive - need < nj.min - EPS) continue;
          chargeTo = L.arrive; arr = L.arrive - need;
        } else {
          chargeTo = Math.max(L.arrive, need + nj.min);
          if (chargeTo > Math.max(o.maxCharge, L.arrive) + EPS) continue;
          if (chargeTo - L.arrive < EPS && !ni.pinned) continue; // зупинка без зарядки не має сенсу
          arr = chargeTo - need;
          cMin = chargeMin(L.arrive, chargeTo, ni.c.kw, car);
          extra = cMin + overhead + (ni.c.detourMin || 0);
        }
        var drive = legKm / route.distKm * route.durMin, t = L.time + drive + extra;
        if (!labels[j] || t < labels[j].time - EPS) {
          labels[j] = { time: t, arrive: arr, prev: i, fromChargeTo: chargeTo, fromChargeMin: cMin, fromExtra: extra, legKm: legKm, legMin: drive };
        }
      }
    }

    // збирає результат для ланцюжка вузлів, що закінчується в вузлі end
    function build(end) {
      var chain = [], x = end;
      while (x >= 0) { chain.unshift(x); x = labels[x].prev; }
      var stops = [], points = [[0, o.startSoc]], totalMin = 0, driveMin = 0, chargeTot = 0, dest = null, idx, lab, next;
      for (idx = 1; idx < chain.length; idx++) {
        lab = labels[chain[idx]];
        totalMin += lab.time - labels[lab.prev].time;
        driveMin += lab.legMin; chargeTot += lab.fromChargeMin;
        var nd = nodes[chain[idx]];
        points.push([nd.km, lab.arrive]);
        if (nd.dest) { dest = { arrive: lab.arrive, legKm: lab.legKm, legMin: lab.legMin }; continue; }
        next = idx + 1 < chain.length ? labels[chain[idx + 1]] : null;
        var to = next ? next.fromChargeTo : lab.arrive;
        stops.push({ charger: nd.c, arrive: lab.arrive, chargeTo: to, chargeMin: next ? next.fromChargeMin : 0, legKm: lab.legKm, legMin: lab.legMin, pinned: nd.pinned });
        if (to > lab.arrive + EPS) points.push([nd.km, to]);
      }
      return { stops: stops, points: points, totalMin: totalMin, driveMin: driveMin, chargeMinTotal: chargeTot, dest: dest };
    }

    if (labels[n - 1]) {
      var r = build(n - 1); r.ok = true; return r;
    }
    var best = 0;
    for (i = 1; i < n - 1; i++) {
      if (labels[i] && (nodes[i].km > nodes[best].km || (nodes[i].km === nodes[best].km && labels[i].time < labels[best].time))) best = i;
    }
    var p = build(best);
    return { ok: false, reachKm: best === 0 ? 0 : nodes[best].km, stops: p.stops, points: p.points, totalMin: p.totalMin, driveMin: p.driveMin, chargeMinTotal: p.chargeMinTotal, dest: null };
  }

  // id-шки limit зарядок, найближчих за км до точки km (для обмеження кількості розрахунків)
  function nearIds(list, km, limit) {
    var ids = {};
    list.slice().sort(function (a, b) { return Math.abs(a.km - km) - Math.abs(b.km - km); }).slice(0, limit).forEach(function (c) { ids[c.id] = true; });
    return ids;
  }

  // Заміни для зупинки stopIndex: усі зарядки між попереднім і наступним вузлом
  function alternatives(route, chargers, opts, plan, stopIndex, limit) {
    var stops = plan.stops, cur = stops[stopIndex];
    if (!cur) return [];
    var fromKm = stopIndex > 0 ? stops[stopIndex - 1].charger.km : 0;
    var toKm = stopIndex + 1 < stops.length ? stops[stopIndex + 1].charger.km : (plan.dest ? route.distKm : Infinity);
    var base = (opts.pins || []).filter(function (id) { return id !== cur.charger.id; });
    var cands = chargers.filter(function (c) { return c.km > fromKm && c.km < toKm && (!opts.onlyTesla || c.tesla || c.id === cur.charger.id); })
      .sort(function (a, b) { return a.km - b.km; });
    var near = limit && cands.length > limit ? nearIds(cands, cur.charger.km, limit) : null;
    return cands.filter(function (c) { return !near || near[c.id]; })
      .map(function (c) {
        var o2 = {}, key;
        for (key in opts) o2[key] = opts[key];
        o2.pins = base.concat([c.id]);
        var r = solve(route, chargers, o2), arrive = null, found = false;
        if (r.ok) r.stops.forEach(function (s) { if (s.charger.id === c.id) { arrive = s.arrive; found = true; } });
        var ok = r.ok && found;
        return { charger: c, ok: ok, arrive: ok ? arrive : null, totalMin: ok ? r.totalMin : null, deltaMin: ok ? r.totalMin - plan.totalMin : null, current: c.id === cur.charger.id };
      });
  }

  return { DEFAULTS: DEFAULTS, pctPerKm: pctPerKm, chargeMin: chargeMin, solve: solve, alternatives: alternatives };
})();
