// Перетворює http/https-посилання в тексті на клікабельні (текст лишається безпечним: без innerHTML).
var Linkify = (function () {
  'use strict';
  var RE = /https?:\/\/[^\s<>"']+/gi;
  function into(el, text) {
    el.textContent = '';
    var last = 0, m;
    text = String(text);
    RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      var url = m[0], tail = /[.,;:!?)\]}»”]+$/.exec(url);
      if (tail) url = url.slice(0, url.length - tail[0].length);
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = url; a.textContent = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:var(--accent,#2fd7c1);text-decoration:underline;word-break:break-all';
      el.appendChild(a);
      last = m.index + url.length; RE.lastIndex = last;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
    return el;
  }
  return { into: into, isUrl: function (s) { return /^https?:\/\/\S+$/i.test(String(s).trim()); } };
})();
