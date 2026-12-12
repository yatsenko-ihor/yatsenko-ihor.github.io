// Налаштування з'єднання для всіх сторінок: сигнальний сервер (?sig=host:port для тестів) і власний TURN-ретранслятор.
// TURN зберігається лише в браузері пристрою (localStorage) і передається телефону всередині QR-посилання:
//   phone.html#<код авто>&turn=<base64url від {host,user,pass}>
// У репозиторії й на сервері його немає.
var TTIce = (function () {
  'use strict';
  var KEY = 'tt-turn';

  function valid(c) {
    return !!c && typeof c.host === 'string' && /^[a-z0-9.\-]+(:\d{1,5})?$/i.test(c.host) &&
      typeof c.user === 'string' && c.user.length > 0 && c.user.length < 200 &&
      typeof c.pass === 'string' && c.pass.length > 0 && c.pass.length < 200;
  }
  function get() {
    try { var c = JSON.parse(localStorage.getItem(KEY)); return valid(c) ? c : null; } catch (e) { return null; }
  }
  function set(c) {
    try { if (c) localStorage.setItem(KEY, JSON.stringify({ host: c.host, user: c.user, pass: c.pass })); else localStorage.removeItem(KEY); } catch (e) {}
  }
  function enc(c) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function dec(s) { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))))); }

  // Розбирає location.hash: повертає ідентифікатор і, якщо в посиланні є TURN, зберігає його.
  function readHash() {
    var parts = (location.hash || '').slice(1).split('&');
    for (var i = 1; i < parts.length; i++) {
      if (parts[i].indexOf('turn=') === 0) { try { var c = dec(parts[i].slice(5)); if (valid(c)) set(c); } catch (e) {} }
    }
    return parts[0].replace(/[^a-z0-9]/gi, '');
  }
  function hashPart() { var c = get(); return c ? '&turn=' + enc(c) : ''; }

  function sig() {
    var m = /[?&]sig=([^&#]+)/.exec(location.search);
    if (!m) return {};
    var hp = decodeURIComponent(m[1]).split(':');
    return { host: hp[0], port: +hp[1] || 9000, path: '/', secure: false };
  }
  function hostPort(c) { return /:\d+$/.test(c.host) ? c.host : c.host + ':3478'; }
  function peerOpts() {
    var o = sig(), c = get();
    if (c) {
      var hp = hostPort(c);
      o.config = { iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:' + hp },
        { urls: ['turn:' + hp + '?transport=udp', 'turn:' + hp + '?transport=tcp'], username: c.user, credential: c.pass }
      ] };
    }
    return o;
  }
  return { get: get, set: set, valid: valid, readHash: readHash, hashPart: hashPart, peerOpts: peerOpts };
})();
