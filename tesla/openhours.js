// Мінімальний розбір OSM opening_hours: «відкрито зараз?» Повертає true / false / null (не вдалося зрозуміти).
var OpenNow = (function () {
  'use strict';
  var D = { mo: 0, tu: 1, we: 2, th: 3, fr: 4, sa: 5, su: 6 };
  function mins(s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s); return m ? +m[1] * 60 + +m[2] : null; }
  function days(spec) {
    var out = [], parts = spec.split(',');
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim().toLowerCase(), r = /^([a-z]{2})(?:-([a-z]{2}))?$/.exec(p);
      if (!r || D[r[1]] == null || (r[2] && D[r[2]] == null)) return null;
      var a = D[r[1]], b = r[2] ? D[r[2]] : a;
      for (var d = a, n = 0; n < 8; n++, d = (d + 1) % 7) { out.push(d); if (d === b) break; }
    }
    return out;
  }
  function check(str, now) {
    if (!str) return null;
    now = now || new Date();
    str = String(str).trim();
    if (str === '24/7') return true;
    var wd = (now.getDay() + 6) % 7, t = now.getHours() * 60 + now.getMinutes(), rules = str.split(';'), res = null;
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i].trim();
      if (!r || /^(ph|sh)\b/i.test(r) || /^(PH|SH)/.test(r)) continue;
      var m = /^((?:[A-Za-z]{2}(?:-[A-Za-z]{2})?)(?:\s*,\s*[A-Za-z]{2}(?:-[A-Za-z]{2})?)*)?\s*(.*)$/.exec(r);
      if (!m) return null;
      var dl = m[1] ? days(m[1]) : [0, 1, 2, 3, 4, 5, 6];
      if (!dl) return null;
      var rest = m[2].trim().toLowerCase();
      if (dl.indexOf(wd) < 0) continue;
      if (rest === 'off' || rest === 'closed') { res = false; continue; }
      if (rest === '24/7' || rest === '') { res = true; continue; }
      var iv = rest.split(','), ok = false;
      for (var k = 0; k < iv.length; k++) {
        var x = /^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/.exec(iv[k].trim());
        if (!x) return null;
        var a = mins(x[1]), b = mins(x[2]);
        if (a == null || b == null) return null;
        if (b <= a) { if (t >= a || t < b) ok = true; } else if (t >= a && t < b) ok = true;
      }
      res = ok;
    }
    return res;
  }
  return { check: check };
})();
