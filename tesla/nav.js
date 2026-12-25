// Спільна дія «відправити місце»: якщо телефон у парі й на зв'язку, шле йому точку (відкриється в Google Maps),
// інакше показує віконце з назвою й координатами, які можна скопіювати в навігацію авто.
var NavSend = (function () {
  'use strict';
  var toastEl = null, toastT = null, pop = null;
  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
  function toast(text) {
    if (!toastEl) {
      toastEl = el('div', 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--accent);color:var(--on-accent);' +
        'font:600 17px system-ui,sans-serif;padding:14px 22px;border-radius:12px;z-index:60;box-shadow:0 6px 24px rgba(0,0,0,.5)');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 4000);
  }
  function copyBtn(label, text, main) {
    var b = el('button', '', label);
    b.className = 'btn' + (main ? ' main' : '');
    b.onclick = function () {
      var done = function (ok) { b.textContent = ok ? 'Скопійовано ✓' : 'Не вдалося скопіювати'; setTimeout(function () { b.textContent = label; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      else done(false);
    };
    return b;
  }
  function close() { if (pop) { pop.remove(); pop = null; } }
  function show(p) {
    close();
    pop = el('div', 'position:fixed;inset:0;z-index:50;background:rgba(8,9,12,.8);display:flex;align-items:center;justify-content:center;padding:20px');
    pop.id = 'navPop';
    var card = el('div', 'width:100%;max-width:520px;padding:22px'); card.className = 'card';
    var coords = p.lat.toFixed(5) + ', ' + p.lon.toFixed(5);
    card.appendChild(el('h3', 'font-size:22px;margin:0 0 6px;line-height:1.25;user-select:text;-webkit-user-select:text', p.title));
    var c = el('div', 'font-size:30px;font-weight:700;font-variant-numeric:tabular-nums;margin:6px 0 12px;user-select:text;-webkit-user-select:text', coords);
    c.id = 'navCoords'; card.appendChild(c);
    card.appendChild(el('p', 'color:var(--dim);font-size:14px;margin:0 0 14px;line-height:1.45', 'Телефон не підключено. Скопіюй назву або координати й встав у навігацію авто.'));
    var col = el('div', 'display:flex;flex-direction:column;gap:10px');
    col.appendChild(copyBtn('Скопіювати координати', coords, true));
    col.appendChild(copyBtn('Скопіювати назву', p.title));
    var x = el('button', '', 'Закрити'); x.className = 'btn'; x.onclick = close; col.appendChild(x);
    card.appendChild(col); pop.appendChild(card);
    pop.onclick = function (e) { if (e.target === pop) close(); };
    document.body.appendChild(pop);
  }
  if (window.CarLink) CarLink.on('msg', function (m) { if (m.t === 'place-ok') toast('Телефон отримав ✓'); });
  return {
    toast: toast,
    label: function () { return (window.CarLink && CarLink.connected()) ? 'На телефон' : 'Координати'; },
    go: function (p) {
      try {
        var rl = JSON.parse(localStorage.getItem('tt-recent')) || [];
        rl = rl.filter(function (x) { return !(Math.abs(x.lat - p.lat) < 1e-4 && Math.abs(x.lon - p.lon) < 1e-4); });
        rl.unshift({ title: String(p.title || '').slice(0, 120), lat: p.lat, lon: p.lon, ts: Date.now(), src: location.pathname.split('/').pop() });
        localStorage.setItem('tt-recent', JSON.stringify(rl.slice(0, 60)));
      } catch (e) {}
      if (window.CarLink && CarLink.send({ t: 'place', title: p.title, lat: p.lat, lon: p.lon })) { toast('Надсилаю на телефон…'); return true; }
      show(p); return false;
    }
  };
})();
