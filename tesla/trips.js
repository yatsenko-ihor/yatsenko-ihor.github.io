// Спільне сховище поїздок (IndexedDB) для всіх сторінок тулбокса.
var TripDB = (function () {
  'use strict';
  var dbp = null;
  function db() {
    if (!dbp) dbp = new Promise(function (res, rej) {
      var rq = indexedDB.open('tesla-toolbox', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('trips', { keyPath: 'id' }); };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    });
    return dbp;
  }
  function tx(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction('trips', mode), r = fn(t.objectStore('trips'));
        t.oncomplete = function () { res(r && r.result); };
        t.onerror = function () { rej(t.error); };
        t.onabort = function () { rej(t.error); };
      });
    });
  }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  return {
    put: function (t) { return tx('readwrite', function (s) { return s.put(t); }).catch(function (e) { console.error('save', e); }); },
    all: function () { return tx('readonly', function (s) { return s.getAll(); }); },
    clear: function () { return tx('readwrite', function (s) { return s.clear(); }); },
    del: function (id) { return tx('readwrite', function (s) { return s.delete(id); }); },
    fileName: function (t) {
      var d = new Date(t.start);
      return 'trip-' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '.gpx';
    },
    gpx: function (t) {
      return '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Tesla Toolbox" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' +
        new Date(t.start).toISOString() + '</name><trkseg>' + t.points.map(function (p) {
          return '<trkpt lat="' + p[1].toFixed(6) + '" lon="' + p[2].toFixed(6) + '">' +
            (p[3] != null ? '<ele>' + p[3].toFixed(1) + '</ele>' : '') + '<time>' + new Date(p[0]).toISOString() + '</time></trkpt>';
        }).join('') + '</trkseg></trk></gpx>';
    }
  };
})();
