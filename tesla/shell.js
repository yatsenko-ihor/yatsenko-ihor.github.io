// Спільна оболонка всіх сторінок авто: каталог застосунків, лічильник відкриттів, швидка панель внизу,
// переклад (uk/de/en) і віддалені команди з телефона. Вантажиться з theme.js.
(function () {
  'use strict';
  window.TT_VERSION='2026.12.13-8';
  var A = window.TTApps = [
    ['drive.html', 'Панель'], ['limit.html', 'Ліміт швидкості'], ['accel.html', 'Заміри розгону'], ['gmeter.html', 'G-метр'],
    ['guide.html', 'Гід по дорозі'], ['weather.html', 'Погода по дорозі'], ['rain.html', 'Радар дощу'], ['chargers.html', 'Зарядки поруч'], ['chargeplan.html', 'Планувальник зарядок'],
    ['autobahn.html', 'Автобан'], ['stops.html', 'Де зупинитись'], ['country.html', 'Країна'], ['eco.html', 'Тренер економії'],
    ['zones.html', 'Геозони'], ['panel.html', 'Конструктор панелі'],
    ['ahead.html', 'Що попереду'], ['around.html', 'Що за вікном'], ['wind.html', 'Вітер'], ['routes.html', 'Порівняння маршрутів'],
    ['commute.html', 'Щоденний маршрут'], ['over.html', 'Перевищення'], ['bridges.html', 'Мости й тунелі'], ['marks.html', 'Мітки'],
    ['recent.html', 'Недавні місця'], ['plan.html', 'План поїздки'], ['walk.html', 'Поки заряджається'], ['adventure.html', 'Випадкова пригода'],
    ['drivers.html', 'Зміна водія'], ['home.html', 'Їду додому'], ['map.html', 'Карта'], ['prefetch.html', 'Завантаження наперед'],
    ['sos.html', 'Аварійна картка'], ['signs.html', 'Чужі знаки'], ['plates.html', 'Номери'],
    ['radio.html', 'Радіо'], ['board.html', 'Табло'], ['park.html', 'Паркування'], ['viz.html', 'Візуалізатор'],
    ['arrive.html', 'Скоро приїдемо'], ['ttt.html', 'Хрестики-нулики'], ['planes.html', 'Літаки'], ['arcade.html', 'Ігри'],
    ['hockey.html', 'Повітряний хокей'], ['reaction.html', 'Тест реакції'], ['booth.html', 'Фотобудка'], ['songs.html', 'Пісенник'],
    ['link.html', 'Телефон'], ['share.html', 'Спільна локація'], ['convoy.html', 'Колона'],
    ['look.html', 'Вигляд'], ['data.html', 'Дані й оновлення'], ['profiles.html', 'Профілі'], ['status.html', 'Стан сервісів']
  ];
  var page = location.pathname.split('/').pop() || 'index.html';
  function ls(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function nameOf(h) { for (var i = 0; i < A.length; i++) if (A[i][0] === h) return A[i][1]; return h; }

  /* ---------- лічильник відкриттів (для «Найчастіші» й «Останні») ---------- */
  if (page !== 'index.html' && /\.html$/.test(page)) {
    var u = ls('tt-usage') || {}, e = u[page] || { n: 0 };
    e.n++; e.last = Date.now(); u[page] = e; lsSet('tt-usage', u);
  }

  /* ---------- переклад: точні збіги текстових вузлів і атрибутів ---------- */
  var L = [
    ['← Тулбокс', '← Toolbox', '← Toolbox'], ['Закрити', 'Schließen', 'Close'], ['Скасувати', 'Abbrechen', 'Cancel'],
    ['Зберегти', 'Speichern', 'Save'], ['Надіслати', 'Senden', 'Send'], ['Видалити', 'Löschen', 'Delete'], ['Назад', 'Zurück', 'Back'],
    ['Так', 'Ja', 'Yes'], ['Ні', 'Nein', 'No'], ['Готово', 'Fertig', 'Done'], ['Змінити', 'Bearbeiten', 'Edit'], ['Пошук', 'Suche', 'Search'],
    ['Чекаю на GPS…', 'Warte auf GPS…', 'Waiting for GPS…'], ['Скопіювати координати', 'Koordinaten kopieren', 'Copy coordinates'],
    ['Скопіювати назву', 'Namen kopieren', 'Copy name'], ['На телефон', 'Aufs Telefon', 'To phone'], ['Координати', 'Koordinaten', 'Coordinates'],
    ['Телефон підключено', 'Telefon verbunden', 'Phone connected'], ['Чекаю телефон', 'Warte auf Telefon', 'Waiting for phone'],
    ['З\'єднуюсь…', 'Verbinde…', 'Connecting…'], ['Відстань', 'Entfernung', 'Distance'],
    ['Час', 'Zeit', 'Time'], ['Швидкість', 'Geschwindigkeit', 'Speed'], ['Старт', 'Start', 'Start'], ['Стоп', 'Stopp', 'Stop'],
    ['Скинути', 'Zurücksetzen', 'Reset'], ['Додати', 'Hinzufügen', 'Add'], ['Відкрити', 'Öffnen', 'Open'], ['Повторити', 'Wiederholen', 'Retry'],
    ['Їзда', 'Fahren', 'Driving'], ['Дорога й місця', 'Route & Orte', 'Road & places'], ['Безпека', 'Sicherheit', 'Safety'],
    ['Стоянка і зарядка', 'Parken & Laden', 'Parking & charging'], ['Пасажири', 'Passagiere', 'Passengers'],
    ['Зв\'язок', 'Verbindung', 'Connection'], ['Налаштування', 'Einstellungen', 'Settings'], ['Далі в черзі', 'Demnächst', 'Coming next'],
    ['скоро', 'bald', 'soon'], ['Швидкий доступ', 'Schnellzugriff', 'Quick access'], ['Приховані', 'Ausgeblendet', 'Hidden'],
    ['Усі застосунки', 'Alle Apps', 'All apps'], ['Знайти застосунок…', 'App suchen…', 'Find an app…'], ['Нічого не знайдено', 'Nichts gefunden', 'Nothing found'],
    ['Останні', 'Zuletzt', 'Recent'], ['Найчастіші', 'Häufig', 'Most used'],
    ['Темна', 'Dunkel', 'Dark'], ['Світла', 'Hell', 'Light'], ['Як у системі', 'Wie System', 'System'], ['Схема', 'Schema', 'Scheme'],
    ['Колір акценту', 'Akzentfarbe', 'Accent colour'], ['Мова', 'Sprache', 'Language'], ['Одиниці', 'Einheiten', 'Units']
  ];
  var N = { 'Панель': ['Cockpit', 'Dashboard'], 'Ліміт швидкості': ['Tempolimit', 'Speed limit'], 'Заміри розгону': ['Beschleunigung', 'Acceleration'],
    'G-метр': ['G-Meter', 'G-meter'], 'Гід по дорозі': ['Reiseführer', 'Road guide'], 'Погода по дорозі': ['Wetter unterwegs', 'Weather en route'],
    'Радар дощу': ['Regenradar', 'Rain radar'], 'Зарядки поруч': ['Ladesäulen', 'Chargers nearby'], 'Автобан': ['Autobahn', 'Autobahn'],
    'Де зупинитись': ['Rast & Pause', 'Where to stop'], 'Країна': ['Land', 'Country'], 'Тренер економії': ['Spar-Coach', 'Economy coach'],
    'Геозони': ['Geozonen', 'Geofences'], 'Конструктор панелі': ['Panel-Baukasten', 'Panel builder'], 'Що попереду': ['Voraus', 'Ahead'],
    'Що за вікном': ['Draußen', 'Outside'], 'Вітер': ['Wind', 'Wind'], 'Порівняння маршрутів': ['Routenvergleich', 'Route compare'],
    'Щоденний маршрут': ['Tagesroute', 'Daily route'], 'Перевищення': ['Tempoverstöße', 'Speeding'], 'Мости й тунелі': ['Brücken & Tunnel', 'Bridges & tunnels'],
    'Мітки': ['Markierungen', 'Marks'], 'Недавні місця': ['Zuletzt besucht', 'Recent places'], 'План поїздки': ['Reiseplan', 'Trip plan'],
    'Поки заряджається': ['Beim Laden', 'While charging'], 'Випадкова пригода': ['Zufallsausflug', 'Random trip'], 'Зміна водія': ['Fahrerwechsel', 'Driver swap'],
    'Їду додому': ['Fahre heim', 'Heading home'], 'Карта': ['Karte', 'Map'], 'Завантаження наперед': ['Vorab laden', 'Preload route'],
    'Аварійна картка': ['Notfallkarte', 'Emergency card'], 'Чужі знаки': ['Fremde Regeln', 'Foreign rules'], 'Номери': ['Kennzeichen', 'Plates'],
    'Радіо': ['Radio', 'Radio'], 'Табло': ['Anzeigetafel', 'Sign board'], 'Паркування': ['Parken', 'Parking'], 'Візуалізатор': ['Visualizer', 'Visualizer'],
    'Скоро приїдемо': ['Gleich da', 'Almost there'], 'Хрестики-нулики': ['Tic-Tac-Toe', 'Tic-tac-toe'], 'Літаки': ['Flugzeuge', 'Planes'], 'Ігри': ['Spiele', 'Games'],
    'Повітряний хокей': ['Lufthockey', 'Air hockey'], 'Тест реакції': ['Reaktionstest', 'Reaction test'], 'Фотобудка': ['Fotobox', 'Photo booth'],
    'Пісенник': ['Liederbuch', 'Songbook'], 'Телефон': ['Telefon', 'Phone'], 'Спільна локація': ['Standort teilen', 'Share location'], 'Колона': ['Kolonne', 'Convoy'],
    'Вигляд': ['Aussehen', 'Appearance'], 'Дані й оновлення': ['Daten & Update', 'Data & updates'], 'Профілі': ['Profile', 'Profiles'],
    'Стан сервісів': ['Dienststatus', 'Service status'], 'Діагностика': ['Diagnose', 'Diagnostics'] };
  var D = { de: {}, en: {} };
  L.forEach(function (r) { D.de[r[0]] = r[1]; D.en[r[0]] = r[2]; });
  Object.keys(N).forEach(function (k) { D.de[k] = N[k][0]; D.en[k] = N[k][1]; });
  var lang = window.TTPref ? TTPref.lang() : 'uk';
  function tr(s) { if (lang === 'uk' || !s) return s; var d = D[lang]; return d && d[s] != null ? d[s] : s; }
  window.TTTr = tr;
  var ATTRS = ['placeholder', 'title', 'aria-label'], busy = false;
  function walk(root) {
    if (lang === 'uk' || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
      var raw = t.nodeValue, key = raw.trim();
      if (!key) return;
      var v = D[lang][key];
      if (v != null && v !== key) t.nodeValue = raw.replace(key, v);
    });
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : [];
    Array.prototype.forEach.call(els, function (el) {
      ATTRS.forEach(function (a) { var v = el.getAttribute(a); if (v && D[lang][v]) el.setAttribute(a, D[lang][v]); });
    });
  }
  function startI18n() {
    if (lang === 'uk') return;
    if (/\.html$/.test(page) && document.title) {
      var m = /^(.*?) — Tesla Toolbox$/.exec(document.title);
      if (m && D[lang][m[1]]) document.title = D[lang][m[1]] + ' — Tesla Toolbox';
    }
    walk(document.body);
    var timer = null;
    new MutationObserver(function () {
      if (busy) return;
      clearTimeout(timer);
      timer = setTimeout(function () { busy = true; try { walk(document.body); } finally { busy = false; } }, 120);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- швидка панель внизу ---------- */
  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
  function dock() {
    if (page === 'index.html' || /[?&]nodock/.test(location.search) || document.documentElement.hasAttribute('data-nodock')) return;
    var handle = el('button', 'position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:96px;height:16px;padding:0;border:1px solid var(--line);' +
      'border-bottom:0;border-radius:9px 9px 0 0;background:var(--btn);color:var(--dim);font-size:10px;line-height:14px;cursor:pointer;z-index:55;opacity:.75');
    handle.textContent = '▲'; handle.setAttribute('aria-label', 'Швидка панель');
    var bar = el('div', 'position:fixed;left:0;right:0;bottom:0;height:64px;background:var(--card);border-top:1px solid var(--line);z-index:56;display:flex;gap:8px;' +
      'align-items:center;padding:0 10px;overflow-x:auto');
    bar.hidden = true;
    function fill() {
      bar.innerHTML = '';
      var close = el('button', 'flex:none;width:44px;height:48px;border:1px solid var(--line);border-radius:10px;background:var(--btn);font-size:16px;cursor:pointer', '▼');
      close.onclick = function () { bar.hidden = true; handle.hidden = false; };
      bar.appendChild(close);
      function link(h, t, strong) {
        var a = el('a', 'flex:none;height:48px;padding:0 14px;border-radius:10px;border:1px solid ' + (strong ? 'var(--accent)' : 'var(--line)') + ';background:' +
          (strong ? 'var(--accent);color:var(--on-accent)' : 'var(--btn)') + ';text-decoration:none;font-size:15px;font-weight:600;display:inline-flex;align-items:center;white-space:nowrap', tr(t));
        a.href = h; return a;
      }
      bar.appendChild(link('./', 'Тулбокс', true));
      var u = ls('tt-usage') || {}, hid = (ls('tt-home') || {}).hidden || [];
      Object.keys(u).filter(function (k) { return k !== page && hid.indexOf(k) < 0 && /\.html$/.test(k) && nameOf(k) !== k; })
        .sort(function (a, b) { return (u[b].n || 0) - (u[a].n || 0); }).slice(0, 7)
        .forEach(function (k) { bar.appendChild(link(k, nameOf(k))); });
    }
    handle.onclick = function () { fill(); bar.hidden = false; handle.hidden = true; };
    document.body.appendChild(handle); document.body.appendChild(bar);
  }

  /* ---------- віддалені команди з телефона ---------- */
  function remote() {
    if (!window.CarLink) return;
    CarLink.on('msg', function (m) {
      if (!m || m.t !== 'rc') return;
      if (m.cmd === 'goto' && typeof m.page === 'string' && /^[a-z0-9-]+\.html$/.test(m.page) && nameOf(m.page) !== m.page) { location.href = m.page; return; }
      if (m.cmd === 'home') { location.href = './'; return; }
      if (m.cmd === 'back') { history.back(); return; }
      window.dispatchEvent(new CustomEvent('tt-rc', { detail: m }));
    });
    // телефон питає, на якій сторінці авто і які команди вона знає
    CarLink.on('msg', function (m) {
      if (m && m.t === 'rc?') CarLink.send({ t: 'rc-state', page: page, name: nameOf(page), apps: A.map(function (a) { return a[0]; }) });
    });
  }

  /* ---------- дані з телефона: план поїздки, пісні ---------- */
  function say(text) {
    var d = document.createElement('div'); d.textContent = text;
    d.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--accent);color:var(--on-accent);font:600 17px system-ui,sans-serif;padding:14px 22px;border-radius:12px;z-index:99;box-shadow:0 6px 24px rgba(0,0,0,.5)';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 5000);
  }
  function incoming() {
    if (!window.CarLink) return;
    CarLink.on('msg', function (m) {
      if (!m) return;
      if (m.t === 'plan' && Array.isArray(m.list)) {
        var cur = ls('tt-plan') || [], add = m.list.slice(0, 30).map(function (q) { return String(q).trim().slice(0, 200); }).filter(Boolean);
        add.forEach(function (q, i) { cur.push({ id: Date.now() + i, q: q, done: false }); });
        try { localStorage.setItem('tt-plan', JSON.stringify(cur.slice(-60))); } catch (e) {}
        CarLink.send({ t: 'plan-ok', n: add.length }); say('Плани з телефона: ' + add.length);
        window.dispatchEvent(new CustomEvent('tt-plan'));
      } else if (m.t === 'song' && typeof m.title === 'string' && typeof m.text === 'string' && m.text.length < 60000) {
        var all = ls('tt-songs') || [], id = Date.now();
        all = all.filter(function (x) { return x.title !== m.title.slice(0, 80); });
        all.unshift({ id: id, title: m.title.trim().slice(0, 80) || 'Без назви', text: m.text, key: 0 });
        try { localStorage.setItem('tt-songs', JSON.stringify(all.slice(0, 200))); } catch (e) {}
        CarLink.send({ t: 'song-ok', title: m.title.slice(0, 80) }); say('Нова пісня: ' + m.title.slice(0, 40));
        window.dispatchEvent(new CustomEvent('tt-songs'));
      }
    });
  }

  function boot() { dock(); startI18n(); remote(); incoming(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
