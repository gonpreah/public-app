/* English / Khmer for uriahlyford.com. English is in the page; Khmer comes from /km.js (built by site-src/km-build.cjs),
   loaded only when Khmer is chosen (localStorage "ul.lang" = "km"). We swap text by exact match: whole text nodes, or
   the inner HTML of a small element that has inline tags in it. Things people type are never touched.
   Mark anything that must stay as written with data-noi18n. */
(function () {
  var root = document.documentElement, km = false;
  try { km = localStorage.getItem('ul.lang') === 'km'; } catch (e) {}
  window.UL_LANG = km ? 'km' : 'en';
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  var INLINE = { B: 1, A: 1, SMALL: 1, SPAN: 1, EM: 1, STRONG: 1, I: 1, BR: 1, TIME: 1 };
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, SVG: 1, svg: 1, NOSCRIPT: 1, INPUT: 1 };
  window.UL_I18N = { norm: norm, INLINE: INLINE, SKIP: SKIP, mixed: mixed };
  /* an element whose children are text plus only simple inline tags: translated as one piece, tags and all */
  function mixed(el) {
    if (!el.children.length || el.children.length > 8) return false;
    var text = false;
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) { if (n.nodeValue.trim()) text = true; }
      else if (n.nodeType === 1) { if (!INLINE[n.tagName] || n.hasAttribute('data-done') || n.hasAttribute('data-cta') || n.querySelector('input,button,svg,img')) return false; }
    }
    return text;
  }

  function wire() {
    [].forEach.call(document.querySelectorAll('[data-lang-toggle]'), function (b) {
      b.textContent = km ? 'English' : (b.classList.contains('btn') ? 'អានជាភាសាខ្មែរ →' : 'ខ្មែរ');
      b.setAttribute('aria-label', km ? 'Read this site in English' : 'អានគេហទំព័រនេះជាភាសាខ្មែរ');
      b.onclick = function () { try { localStorage.setItem('ul.lang', km ? 'en' : 'km'); } catch (e) {} location.reload(); };
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
  if (!km) return;
  root.lang = 'km'; root.classList.add('km');

  var D = null, RX = [];
  function one(k) {
    if (D[k] != null) return D[k];
    for (var i = 0; i < RX.length; i++) if (RX[i][0].test(k)) return k.replace(RX[i][0], function () { var a = arguments; return RX[i][1].replace(/\$(\d)/g, function (_, n) { var v = a[+n]; return D[v] != null ? D[v] : v; }); });
    var m = /^([^A-Za-z<]*)([\s\S]*?)(\s*[→↗]|\s\d+%|:)?$/.exec(k);
    if (m && (m[1] || m[3]) && D[m[2]] != null) return m[1] + D[m[2]] + (m[3] || '');
    return null;
  }
  function tr(s) {
    var k = norm(s); if (!k) return null;
    var v = one(k); if (v != null) return v;
    if (k.indexOf(' · ') > 0 && k.indexOf('<') < 0) { var hit = false, out = k.split(' · ').map(function (x) { var y = one(x); if (y != null) hit = true; return y != null ? y : x; }); if (hit) return out.join(' · '); }
    return null;
  }
  function walk(el) {
    if (el.nodeType === 3) { var v = tr(el.nodeValue); if (v != null && v !== norm(el.nodeValue)) el.nodeValue = el.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, '$1' + v.replace(/\$/g, '$$$$') + '$2'); return; }
    if (el.nodeType !== 1 || SKIP[el.tagName] || el.hasAttribute('data-noi18n') || el.isContentEditable) return;
    ['placeholder', 'aria-label', 'title', 'alt', 'data-todo', 'data-again'].forEach(function (a) { if (el.hasAttribute(a)) { var v = tr(el.getAttribute(a)); if (v != null && v !== el.getAttribute(a)) el.setAttribute(a, v); } });
    if (mixed(el)) { var h = tr(el.innerHTML); if (h != null) { if (h !== norm(el.innerHTML)) el.innerHTML = h; return; } }
    for (var n = el.firstChild; n; n = n.nextSibling) walk(n);
  }
  function start() {
    D = window.UL_KM || {}; RX = (window.UL_KM_RX || []).map(function (r) { return [new RegExp(r[0]), r[1]]; });
    walk(document.body);
    if (document.title && D[norm(document.title)]) document.title = D[norm(document.title)];
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') { if (m.target.parentNode && !SKIP[m.target.parentNode.tagName]) walk(m.target); return; }
        [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 3 ? n.parentNode && !n.parentNode.closest('[data-noi18n],textarea') : !(n.closest && n.closest('[data-noi18n]'))) walk(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  var s = document.createElement('script'); s.src = '/km.js';
  s.onload = function () { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); };
  document.head.appendChild(s);
})();
