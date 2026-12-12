// Діагностика зв'язку авто ↔ телефон: журнал подій і покрокова перевірка з висновком.
// Сторінка викликає Diag.setup({ role, button, target, info }) і пише події через Diag.log().
var Diag = (function () {
  'use strict';
  var lines = [], opts = null, box = null, out = null, report = [], running = false;

  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function log(s) {
    var d = new Date();
    lines.push(p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + '  ' + s);
    if (lines.length > 60) lines.shift();
    if (box && !running) render();
  }
  function sigOpts() {
    var m = /[?&]sig=([^&#]+)/.exec(location.search);
    if (!m) return {};
    var hp = decodeURIComponent(m[1]).split(':');
    return { host: hp[0], port: +hp[1] || 9000, path: '/', secure: false };
  }
  function sigBase() {
    var o = sigOpts();
    return o.host ? 'http://' + o.host + ':' + o.port + '/peerjs' : 'https://0.peerjs.com:443/peerjs';
  }
  function browser() {
    var ua = navigator.userAgent, m;
    if ((m = /(iPhone|iPad).*OS (\d+)_/.exec(ua))) return m[1] + ', iOS ' + m[2];
    if ((m = /Android (\d+).*Chrome\/(\d+)/.exec(ua))) return 'Android ' + m[1] + ', Chrome ' + m[2];
    if ((m = /Chrome\/(\d+)/.exec(ua))) return 'Chromium ' + m[1];
    return ua.slice(0, 60);
  }
  function timed(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('немає відповіді за ' + ms / 1000 + ' с')); }, ms); })]);
  }
  function add(kind, text) { report.push('[' + kind + '] ' + text); render(); }

  function gather(cfg) {
    return new Promise(function (res) {
      var types = {}, pc;
      try { pc = new RTCPeerConnection(cfg); } catch (e) { res({ error: e.message }); return; }
      pc.createDataChannel('x');
      var done = false;
      function fin() { if (!done) { done = true; try { pc.close(); } catch (e) {} res(types); } }
      pc.onicecandidate = function (e) {
        if (!e.candidate) { fin(); return; }
        var m = / typ (\w+)/.exec(e.candidate.candidate);
        if (m) types[m[1]] = 1;
      };
      pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).catch(fin);
      setTimeout(fin, 7000);
    });
  }
  function pairType(c) {
    try {
      return c.peerConnection.getStats().then(function (st) {
        var local = null;
        st.forEach(function (r) { if (r.type === 'candidate-pair' && r.state === 'succeeded' && (r.nominated || r.selected)) local = r.localCandidateId; });
        var type = '';
        st.forEach(function (r) { if (r.id === local) type = r.candidateType; });
        return type;
      }).catch(function () { return ''; });
    } catch (e) { return Promise.resolve(''); }
  }

  async function run() {
    if (running) return;
    running = true; report = [];
    var car = opts.role === 'car', httpOk = false, wsOk = false, tmp = null, cfg, t0, verdict = '';
    add('ІНФО', (car ? 'Авто' : 'Телефон') + ' · ' + browser());
    add(navigator.onLine ? 'OK' : 'ПОМИЛКА', 'Мережа: ' + (navigator.onLine ? 'онлайн' : 'офлайн'));
    if (!window.RTCPeerConnection || !window.Peer) {
      add('ПОМИЛКА', !window.Peer ? 'Бібліотека зв\'язку не завантажилась' : 'Браузер не підтримує WebRTC');
      verdict = 'Перезавантаж сторінку. Якщо не допоможе, цей браузер не підходить.';
    } else {
      t0 = Date.now();
      try {
        var r = await timed(fetch(sigBase() + '/id?ts=' + t0, { cache: 'no-store' }), 8000);
        httpOk = r.ok;
        add(r.ok ? 'OK' : 'ПОМИЛКА', 'Сервер зв\'язку, HTTPS: ' + (r.ok ? 'відповів за ' + (Date.now() - t0) + ' мс' : 'HTTP ' + r.status));
      } catch (e) { add('ПОМИЛКА', 'Сервер зв\'язку, HTTPS: недоступний (' + e.message + ')'); }

      t0 = Date.now();
      try {
        tmp = new Peer(TTIce.peerOpts());
        cfg = tmp.options.config;
        await timed(new Promise(function (res, rej) { tmp.on('open', res); tmp.on('error', function (e) { rej(new Error(e.type)); }); }), 10000);
        wsOk = true;
        add('OK', 'Сервер зв\'язку, WebSocket: підключився за ' + (Date.now() - t0) + ' мс');
      } catch (e) { add('ПОМИЛКА', 'Сервер зв\'язку, WebSocket: ' + e.message); }

      var ty = await gather(cfg || { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      if (ty.error) add('ПОМИЛКА', 'ICE: ' + ty.error);
      else {
        add(ty.host ? 'OK' : 'УВАГА', 'Локальна адреса: ' + (ty.host ? 'є' : 'немає'));
        add(ty.srflx ? 'OK' : 'УВАГА', 'STUN, вихід назовні по UDP: ' + (ty.srflx ? 'працює' : 'не працює'));
        var own = TTIce.get();
        add(ty.relay ? 'OK' : 'УВАГА', 'TURN, ретранслятор (' + (own ? 'свій: ' + own.host : 'публічний PeerJS') + '): ' + (ty.relay ? 'доступний' : 'недоступний'));
      }

      var info = { lines: [] };
      try { if (opts.info) info = opts.info(); }
      catch (e) { add('УВАГА', 'Сторінка завантажила стару версію скриптів (' + e.message + '). Онови сторінку.'); }
      info.lines.forEach(function (l) { add(l[0], l[1]); });

      if (!httpOk && !wsOk) verdict = 'Цей пристрій не дістається сервера зв\'язку (0.peerjs.com). Або мережа його блокує, або сервер зараз не працює.';
      else if (!wsOk) verdict = 'HTTPS до сервера проходить, а WebSocket ні: його блокує мережа або браузер.';
      else if (car) {
        verdict = info.conns ? 'Телефон підключено, канал працює.' : info.peerOpen ? 'Авто зареєстроване на сервері й чекає телефон. Запусти діагностику на телефоні й порівняй код авто.' + (ty.relay ? '' : ' Ретранслятор недоступний: якщо телефон не з\'єднується, спробуй тут «Прямий режим».')
          : 'Сервер доступний, але основне з\'єднання сторінки не відкрите. Онови сторінку й запусти перевірку ще раз.';
      } else if (!opts.target) verdict = 'Телефон не в парі: відскануй QR з екрана авто.';
      else {
        add('ІНФО', 'Пробне з\'єднання з авто (до 20 с)…');
        t0 = Date.now();
        var pr = await new Promise(function (res) {
          var done = false, ice = [], c;
          function fin(x) { if (!done) { done = true; x.ice = ice; x.c = c; res(x); } }
          tmp.on('error', function (e) { if (e.type === 'peer-unavailable') fin({ why: 'unavailable' }); });
          c = tmp.connect(opts.target, { reliable: true });
          c.on('open', function () { fin({ ok: true }); });
          c.on('iceStateChanged', function (s) { ice.push(s); });
          setTimeout(function () { fin({ why: 'timeout' }); }, 20000);
        });
        report.pop();
        if (pr.ok) {
          var pt = await pairType(pr.c);
          add('OK', 'Пробне з\'єднання з авто: встановлено за ' + (Date.now() - t0) + ' мс' +
            (pt ? ' (' + (pt === 'relay' ? 'через ретранслятор' : 'напряму') + ')' : ''));
          verdict = 'Канал до авто працює. Якщо сторінка все одно пише, що зв\'язку немає, онови її.';
        } else if (pr.why === 'unavailable') {
          add('ПОМИЛКА', 'Пробне з\'єднання з авто: сервер не знає авто з цим кодом');
          verdict = 'Сервер не бачить авто з кодом, який запам\'ятав телефон. Відкрий в авто Тулбокс → «Телефон», порівняй код у діагностиці; якщо він інший, відскануй QR заново.';
        } else {
          add('ПОМИЛКА', 'Пробне з\'єднання з авто: не встановилось за 20 с (ICE: ' + (pr.ice.join(' → ') || 'без змін') + ')');
          verdict = 'Сервер бачить авто, але канал між пристроями не проходить. ' + (ty.relay
            ? 'Ретранслятор із телефона доступний, тож запусти діагностику в авто: імовірно, він недоступний там.'
            : 'Ретранслятор недоступний, тож лишається тільки прямий шлях, а його мережа не пропускає. Якщо авто сидить на Wi-Fi цього телефона, закрий це вікно й натисни «Прямий режим».');
        }
      }
    }
    if (tmp) { try { tmp.destroy(); } catch (e) {} }
    report.push('', 'ВИСНОВОК: ' + verdict);
    running = false;
    render();
  }

  function text() { return report.join('\n') + '\n\n— Журнал подій —\n' + (lines.length ? lines.join('\n') : '(порожньо)'); }
  function render() { if (out) { out.textContent = text(); if (running) out.scrollTop = out.scrollHeight; } }
  function btn(label, fn) {
    var b = document.createElement('button');
    b.className = 'btn'; b.textContent = label; b.style.cssText = 'min-height:44px;padding:0 14px;flex:1';
    b.onclick = fn;
    return b;
  }
  function open() {
    if (box) return;
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(8,9,12,.94);display:flex;flex-direction:column;padding:12px;gap:10px';
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:8px;flex:none';
    bar.appendChild(btn('Перевірити ще раз', run));
    var cp = btn('Копіювати', function () {
      var done = function (ok) { cp.textContent = ok ? 'Скопійовано' : 'Не вдалося'; setTimeout(function () { cp.textContent = 'Копіювати'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text()).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
    bar.appendChild(cp);
    bar.appendChild(btn('Закрити', function () { box.remove(); box = null; out = null; }));
    out = document.createElement('pre');
    out.style.cssText = 'flex:1;min-height:0;overflow:auto;margin:0;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;' +
      'font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;color:var(--text);white-space:pre-wrap;word-break:break-word;-webkit-user-select:text;user-select:text';
    box.appendChild(bar); box.appendChild(out);
    document.body.appendChild(box);
    run();
  }
  return {
    log: log,
    setup: function (o) { opts = o; if (o.button) o.button.onclick = open; },
    open: open
  };
})();
