// Спільна локація: авто транслює позицію глядачам напряму через WebRTC (PeerJS), без зберігання на сервері.
// Окремий ідентифікатор від «Телефона»: посилання для глядача дає лише перегляд позиції.
// Працює на будь-якій GPS-сторінці тулбокса, поки трансляцію ввімкнено.
var Share = (function () {
  'use strict';
  var ON = 'tt-share-on', ID = 'tt-share-id';
  var peer = null, conns = [], last = null, lastSent = 0, retry = null, state = 'off', subs = [], badge = null;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function rand(n) {
    var a = new Uint8Array(n), s = '', al = 'abcdefghjkmnpqrstuvwxyz23456789';
    crypto.getRandomValues(a);
    for (var i = 0; i < n; i++) s += al[a[i] % al.length];
    return s;
  }
  function id() { var v = get(ID); if (!v) { v = 'tl' + rand(18); set(ID, v); } return v; }
  function enabled() { return get(ON) === '1'; }
  function sigOpts() {
    var m = /[?&]sig=([^&#]+)/.exec(location.search);
    if (!m) return {};
    var hp = decodeURIComponent(m[1]).split(':');
    return { host: hp[0], port: +hp[1] || 9000, path: '/', secure: false };
  }
  function sigQuery() { var m = /[?&](sig=[^&#]+)/.exec(location.search); return m ? '?' + m[1] : ''; }
  function setState(s) { state = s; paintBadge(); subs.forEach(function (f) { try { f(s); } catch (e) {} }); }

  function paintBadge() {
    if (state === 'off') { if (badge) { badge.remove(); badge = null; } return; }
    if (!document.body) return;
    if (!badge) {
      badge = document.createElement('a');
      badge.href = 'share.html' + sigQuery();
      badge.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:98;background:var(--card);border:1px solid var(--line);color:var(--text);' +
        'font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:999px;text-decoration:none;display:flex;align-items:center;gap:7px';
      document.body.appendChild(badge);
    }
    var color = state === 'ready' ? 'var(--ok)' : (state === 'err' ? 'var(--rec)' : 'var(--warn)');
    badge.innerHTML = '<i style="width:9px;height:9px;border-radius:50%;background:' + color + '"></i>';
    badge.appendChild(document.createTextNode(state === 'err' ? 'Локація: немає зв\'язку' : 'Локація транслюється' + (conns.length ? ' · ' + conns.length : '')));
  }
  function payload() {
    return { t: 'pos', lat: last.lat, lon: last.lon, spd: last.spd, hdg: last.hdg == null ? null : last.hdg, acc: last.acc, ts: last.t };
  }
  function drop(c) {
    var i = conns.indexOf(c);
    if (i >= 0) conns.splice(i, 1);
    setState(state);
  }
  function connect() {
    clearTimeout(retry);
    if (peer) { try { peer.destroy(); } catch (e) {} }
    conns = [];
    setState('connecting');
    var p = peer = new Peer(id(), TTIce.peerOpts());
    p.on('open', function () { if (p === peer) setState('ready'); });
    p.on('connection', function (c) {
      c.on('open', function () {
        conns.push(c);
        if (last && Date.now() - last.t < 30000) c.send(payload());
        setState(state);
      });
      c.on('close', function () { drop(c); });
      c.on('error', function () { drop(c); });
    });
    p.on('disconnected', function () {
      if (p !== peer) return;
      if (!conns.length) setState('err');
      retry = setTimeout(function () {
        if (p !== peer) return;
        if (p.destroyed) connect(); else { try { p.reconnect(); } catch (e) { connect(); } }
      }, 3000);
    });
    p.on('error', function (e) {
      if (p !== peer) return;
      if (['unavailable-id', 'network', 'server-error', 'socket-error', 'socket-closed'].indexOf(e.type) >= 0) {
        setState('err'); clearTimeout(retry); retry = setTimeout(connect, 4000);
      }
    });
  }
  function stop() {
    clearTimeout(retry);
    if (peer) { try { peer.destroy(); } catch (e) {} peer = null; }
    conns = [];
    setState('off');
  }
  function start() {
    if (!enabled()) { setState('off'); return; }
    if (!window.Peer || !window.RTCPeerConnection) { setState('err'); return; }
    connect();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  return {
    enabled: enabled,
    setEnabled: function (on) { set(ON, on ? '1' : '0'); if (on) start(); else stop(); },
    rotate: function () { set(ID, 'tl' + rand(18)); if (enabled()) connect(); },
    viewerUrl: function () { return new URL('where.html' + sigQuery() + '#' + id() + TTIce.hashPart(), location.href).href; },
    state: function () { return state; },
    viewers: function () { return conns.length; },
    on: function (f) { subs.push(f); },
    push: function (fix) {
      last = fix;
      if (!conns.length || fix.t - lastSent < 2000) return;
      lastSent = fix.t;
      var m = payload();
      conns.forEach(function (c) { try { c.send(m); } catch (e) {} });
    }
  };
})();
