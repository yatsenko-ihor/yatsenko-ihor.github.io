// З'єднання авто ↔ телефон через WebRTC (PeerJS).
// Авто має постійний випадковий ідентифікатор; телефон запам'ятовує його після сканування QR.
// Сигнальний сервер: публічний PeerJS Cloud, або свій через ?sig=host:port.
var CarLink = (function () {
  'use strict';
  var ID_KEY = 'tt-car-id', INBOX_KEY = 'tt-inbox';
  var peer = null, conns = [], page = '', state = 'connecting', retry = null, lastErr = '';
  var listeners = { status: [], inbox: [], motion: [], msg: [] };

  function rand(n) {
    var a = new Uint8Array(n), s = '', al = 'abcdefghjkmnpqrstuvwxyz23456789';
    crypto.getRandomValues(a);
    for (var i = 0; i < n; i++) s += al[a[i] % al.length];
    return s;
  }
  function carId() {
    var id = null;
    try { id = localStorage.getItem(ID_KEY); } catch (e) {}
    if (!id) { id = 'tt' + rand(16); try { localStorage.setItem(ID_KEY, id); } catch (e) {} }
    return id;
  }
  function sigOpts() {
    var m = /[?&]sig=([^&#]+)/.exec(location.search);
    if (!m) return {};
    var hp = decodeURIComponent(m[1]).split(':');
    return { host: hp[0], port: +hp[1] || 9000, path: '/', secure: false };
  }
  function sigQuery() { var m = /[?&](sig=[^&#]+)/.exec(location.search); return m ? '?' + m[1] : ''; }
  function phoneUrl() { return new URL('phone.html' + sigQuery() + '#' + carId() + TTIce.hashPart(), location.href).href; }

  function dlog(t) { if (window.Diag) Diag.log(t); }
  function emit(k, v) { listeners[k].forEach(function (f) { try { f(v); } catch (e) { console.error(e); } }); }
  function setState(s) { state = s; emit('status', s); }
  function inbox() { try { return JSON.parse(localStorage.getItem(INBOX_KEY)) || []; } catch (e) { return []; } }
  function saveInbox(l) { try { localStorage.setItem(INBOX_KEY, JSON.stringify(l.slice(0, 30))); } catch (e) {} }

  function toast(text) {
    var d = document.createElement('div');
    d.textContent = text;
    d.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--accent);color:var(--on-accent);' +
      'font:600 17px system-ui,sans-serif;padding:14px 22px;border-radius:12px;z-index:99;box-shadow:0 6px 24px rgba(0,0,0,.5)';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 6000);
  }

  function drop(c) {
    var i = conns.indexOf(c);
    if (i >= 0) conns.splice(i, 1);
    if (state === 'on' && !conns.length) setState('wait');
  }
  var bigIn = {};
  function onPart(m) {
    if (typeof m.id !== 'string' || typeof m.d !== 'string' || !(m.n > 0) || m.n > 400) return;
    var b = bigIn[m.id] || (bigIn[m.id] = { n: m.n, parts: [], got: 0, k: m.k, name: m.name });
    if (b.parts[m.i] == null) { b.parts[m.i] = m.d; b.got++; }
    if (b.got >= b.n) {
      delete bigIn[m.id];
      emit('msg', { t: b.k, name: b.name, data: b.parts.join('') });
    }
  }
  function onData(c, m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'part') { onPart(m); return; }
    if (m.t === 'text' && typeof m.v === 'string' && m.v.trim()) {
      var l = inbox();
      l.unshift({ id: Date.now(), v: m.v.slice(0, 5000) });
      saveInbox(l);
      c.send({ t: 'ack' });
      if (listeners.inbox.length) emit('inbox', l); else toast('Нове з телефона — відкрий «Телефон» у Тулбоксі');
    } else if (m.t === 'trips?') {
      TripDB.all().then(function (list) {
        c.send({ t: 'trips', list: list.filter(function (t) { return t.end != null; })
          .sort(function (a, b) { return b.start - a.start; })
          .map(function (t) { return { id: t.id, start: t.start, end: t.end, dist: t.dist, max: t.max, moving: t.moving }; }) });
      }).catch(function () { c.send({ t: 'trips', list: [] }); });
    } else if (m.t === 'gpx?') {
      TripDB.all().then(function (list) {
        var t = list.filter(function (x) { return x.id === m.id; })[0];
        if (t) c.send({ t: 'gpx', id: t.id, name: TripDB.fileName(t), data: TripDB.gpx(t) });
      });
    } else if (m.t === 'motion') {
      emit('motion', m);
    } else {
      emit('msg', m);
    }
  }

  function connect() {
    clearTimeout(retry);
    if (peer) { try { peer.destroy(); } catch (e) {} }
    conns = [];
    setState('connecting');
    var p = peer = new Peer(carId(), TTIce.peerOpts());
    p.on('open', function () { dlog('сервер: зареєстровано'); if (p === peer) setState(conns.length ? 'on' : 'wait'); });
    p.on('connection', function (c) {
      dlog('вхідне з\'єднання від телефона');
      c.on('iceStateChanged', function (st) { dlog('канал ICE: ' + st); });
      c.on('open', function () { dlog('канал відкрито'); conns.push(c); c.send({ t: 'hello', page: page }); setState('on'); });
      c.on('data', function (m) { onData(c, m); });
      c.on('close', function () { dlog('канал закрито'); drop(c); });
      c.on('error', function (e) { dlog('помилка каналу: ' + (e && e.type || e)); drop(c); });
    });
    p.on('disconnected', function () {
      dlog('сервер: з\'єднання втрачено');
      if (p !== peer) return;
      if (!conns.length) setState('err');
      retry = setTimeout(function () {
        if (p !== peer) return;
        if (p.destroyed) connect(); else { try { p.reconnect(); } catch (e) { connect(); } }
      }, 3000);
    });
    p.on('error', function (e) {
      dlog('помилка: ' + e.type);
      if (p !== peer) return;
      var fatal = ['unavailable-id', 'network', 'server-error', 'socket-error', 'socket-closed'].indexOf(e.type) >= 0;
      if (fatal) { lastErr = e.type; setState('err'); clearTimeout(retry); retry = setTimeout(connect, 4000); }
    });
  }

  return {
    start: function (pageName) {
      page = pageName;
      if (!window.Peer || !window.RTCPeerConnection) { setState('err'); return; }
      connect();
    },
    on: function (k, f) { listeners[k].push(f); },
    state: function () { return state; },
    connected: function () { return conns.length > 0; },
    restart: function () { if (window.Peer && window.RTCPeerConnection) connect(); },
    send: function (m) {
      conns.forEach(function (c) { try { c.send(m); } catch (e) {} });
      return conns.length > 0;
    },
    // Великі дані (резервна копія, фото) йдуть шматками по 30 КБ, на тому боці склеюються й приходять як звичайне повідомлення { t: kind, name, data }.
    sendBig: function (kind, name, str) {
      var id = Date.now() + '-' + Math.random().toString(36).slice(2, 7), size = 30000, n = Math.max(1, Math.ceil(str.length / size));
      if (!conns.length || n > 400) return false;
      for (var i = 0; i < n; i++) {
        var part = { t: 'part', id: id, k: kind, name: name, i: i, n: n, d: str.slice(i * size, (i + 1) * size) };
        conns.forEach(function (c) { try { c.send(part); } catch (e) {} });
      }
      return true;
    },
    debug: function () {
      return { code: carId().slice(-4), open: !!(peer && peer.open), lastErr: lastErr, conns: conns.length, state: state };
    },
    phoneUrl: phoneUrl,
    inbox: inbox,
    saveInbox: saveInbox,
    label: function (s) {
      if (s === 'err') return !window.Peer ? 'Бібліотека зв\'язку не завантажилась' : 'Немає зв\'язку з сервером' + (lastErr ? ' (' + lastErr + ')' : '');
      return { connecting: 'З\'єднуюсь…', wait: 'Чекаю телефон', on: 'Телефон підключено' }[s] || s;
    }
  };
})();
