/* Grow — shared pieces for the Identity / Purpose / Skills tools on uriahlyford.com.
   Everything a person answers stays on their own device (localStorage "ul.grow"); nothing is sent anywhere.
   The data files in grow/data/ are copies from the GonPreah app (public/*.js) — keep them in step by hand. */
var t = function (s) { return s; };            // the data files call t() for translation; English for now
var Grow = (function () {
  /* Khmer: the data files carry both languages (name_en / name_km, or [en, km] pairs). When Khmer is chosen we point the
     English slots at the Khmer text once, here, so the tools need no second code path. */
  var KM = window.UL_LANG === 'km';
  if (KM) {
    var kmFields = function (o) { if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { if (/_km$/.test(k) && o[k] != null) o[k.replace(/_km$/, '_en')] = o[k]; }); };
    var kmPairs = function (o, depth) {
      if (!o || typeof o !== 'object' || depth > 4) return;
      Object.keys(o).forEach(function (k) { var v = o[k];
        if (Array.isArray(v) && v.length === 2 && typeof v[0] === 'string' && typeof v[1] === 'string' && /[\u1780-\u17ff]/.test(v[1])) v[0] = v[1]; else kmPairs(v, depth + 1); });
    };
    (window.GP_APEST || []).forEach(kmFields); (window.GP_APEST_Q || []).forEach(function (q) { if (q.km) q.en = q.km; });
    [window.GP_PDEEP, window.GP_GSDEEP].forEach(function (m) { if (m) Object.keys(m).forEach(function (k) { kmFields(m[k]); }); });
    kmPairs(window.GP_SKILLS, 0); kmPairs(window.GP_SPHERE_ROLES, 0); kmPairs(window.GP_SPHERE_INFO, 0);
  }
  var KEY = 'ul.grow';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  var mem = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); return true; } catch (e) { return false; } }
  function get(k) { return mem[k]; }
  function set(k, v) { mem[k] = v; save(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function list(a) { return '<ul class="g-list">' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function top() { window.scrollTo(0, Math.max(0, ($('#tool') || document.body).getBoundingClientRect().top + window.scrollY - 110)); }

  /* ---- what we know about someone so far (used by the hubs, the plan and the skills page) ---- */
  var SPHERES = {
    family: ['Family & community', 'Homes, villages and neighbourhoods: strong families and caring communities.'],
    church: ['Church & mission', 'Churches, ministries and missions, here and in other nations.'],
    education: ['Education', 'Schools, universities and training: helping people learn and grow.'],
    government: ['Government & justice', 'Public service, law and justice: fair and honest leadership.'],
    media: ['Media & communication', 'News, social media, film and stories that tell the truth well.'],
    arts: ['Arts, sport & entertainment', 'Music, design, sport and beauty that lift people up.'],
    business: ['Business & economy', 'Honest work, good jobs and businesses that serve people.'],
    health: ['Health & science', 'Medicine, counseling and research that help people be whole.'],
    tech: ['Technology', 'Software, engineering and tools that solve real problems.'],
    land: ['Land & environment', 'Farming, building and caring for the land God made.']
  };
  function profile() {
    var p = { type: null, top5: [], gifts: [] };
    var ty = get('type'), st = get('strengths'), gf = get('gifts');
    if (ty && ty.result) p.type = ty.result.type;
    if (st && st.result) p.top5 = st.result.top;
    if (gf && gf.result) p.gifts = gf.result.top.slice(0, 2);
    return p;
  }
  /* where someone's make-up may fit: one vote per sphere from the type, each Top 5 strength and the two strongest gifts */
  function sphereVotes() {
    var p = profile(), v = {};
    function add(a, w) { (a || []).forEach(function (s) { v[s] = (v[s] || 0) + w; }); }
    if (p.type && window.GP_PDEEP && GP_PDEEP[p.type]) add(GP_PDEEP[p.type].spheres, 2);
    if (window.GP_GSDEEP) p.top5.forEach(function (id, i) { if (GP_GSDEEP[id]) add(GP_GSDEEP[id].spheres, i < 2 ? 2 : 1); });
    if (window.GP_APEST) p.gifts.forEach(function (g, i) { var a = GP_APEST.filter(function (x) { return x.id === g; })[0]; if (a) add(a.spheres, i ? 1 : 2); });
    return Object.keys(v).sort(function (a, b) { return v[b] - v[a]; }).map(function (k) { return { id: k, n: v[k] }; });
  }

  /* ---- voice: talk instead of typing. The browser's own speech recognition, English or Khmer; nothing leaves the phone
     through us (the browser may send audio to its own speech service). Where it isn't supported the button hides, and the
     keyboard's microphone still works. ---- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, recBtn = null;
  function voiceLang() { return get('voiceLang') || (KM ? 'km-KH' : 'en-US'); }
  function stopVoice() { if (rec) { try { rec.stop(); } catch (e) {} } }
  function voiceButtons(area) {
    if (!SR) return '<p class="g-hint">Tip: tap the microphone on your keyboard to speak your answer.</p>';
    return '<div class="g-voice" data-for="' + esc(area) + '"><button type="button" class="btn ghost small g-mic" aria-pressed="false">🎙 Speak</button>' +
      '<button type="button" class="g-lang" title="Language you will speak">' + (voiceLang() === 'km-KH' ? 'ខ្មែរ' : 'English') + '</button><span class="g-live" aria-live="polite"></span></div>';
  }
  function bindVoice(root) {
    $$('.g-voice', root).forEach(function (box) {
      var ta = document.getElementById(box.getAttribute('data-for')), mic = $('.g-mic', box), lang = $('.g-lang', box), live = $('.g-live', box);
      lang.onclick = function () { set('voiceLang', voiceLang() === 'km-KH' ? 'en-US' : 'km-KH'); $$('.g-lang').forEach(function (b) { b.textContent = voiceLang() === 'km-KH' ? 'ខ្មែរ' : 'English'; }); };
      mic.onclick = function () {
        if (rec && recBtn === mic) { stopVoice(); return; }
        stopVoice();
        var r = new SR(), base = ta.value ? ta.value.replace(/\s+$/, '') + ' ' : '';
        r.lang = voiceLang(); r.continuous = true; r.interimResults = true;
        r.onresult = function (e) {
          var fin = '', tmp = '';
          for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' '; else tmp += e.results[i][0].transcript; }
          ta.value = base + fin + tmp; ta.dispatchEvent(new Event('input', { bubbles: true }));
        };
        r.onerror = function (e) { live.textContent = e.error === 'not-allowed' ? 'Allow the microphone to use this.' : e.error === 'language-not-supported' ? 'This browser can\'t hear that language. Try the keyboard microphone.' : ''; };
        r.onend = function () { mic.setAttribute('aria-pressed', 'false'); mic.textContent = '🎙 Speak'; if (rec === r) { rec = null; recBtn = null; } };
        try { r.start(); rec = r; recBtn = mic; mic.setAttribute('aria-pressed', 'true'); mic.textContent = '■ Stop'; live.textContent = 'Listening…'; setTimeout(function () { if (live.textContent === 'Listening…') live.textContent = ''; }, 2500); }
        catch (e) { live.textContent = 'Could not start the microphone.'; }
      };
    });
  }
  window.addEventListener('pagehide', stopVoice);

  /* ---- the status chips on hubs and the home page: <span data-done="type"> etc. ---- */
  function statusOf(k) {
    var p = profile(), w = get('wheel'), pl = get('plan'), gp = get('growth');
    if (k === 'type') return p.type ? p.type + (window.GP_PTYPES ? ' · ' + GP_PTYPES[p.type].name : '') : '';
    if (k === 'strengths') return p.top5.length ? 'Top 5 found' : '';
    if (k === 'gifts') return p.gifts.length ? 'Done' : '';
    if (k === 'wheel') return w && w.at ? 'Checked ' + w.at : '';
    if (k === 'plan') return pl && pl.done ? 'Written' : pl && pl.a && Object.keys(pl.a).length ? 'Started' : '';
    if (k === 'skills') return gp && gp.roles && gp.roles.length ? 'Plan made' : '';
    return '';
  }
  function paintStatus() {
    $$('[data-done]').forEach(function (el) {
      var s = statusOf(el.getAttribute('data-done'));
      el.textContent = s ? '✓ ' + s : el.getAttribute('data-todo') || '';
      el.classList.toggle('is-done', !!s);
    });
    $$('[data-cta]').forEach(function (el) { var s = statusOf(el.getAttribute('data-cta')); if (s) el.textContent = el.getAttribute('data-again') || 'See my results'; });
  }
  document.addEventListener('DOMContentLoaded', paintStatus);

  return { get: get, set: set, esc: esc, $: $, $$: $$, today: today, list: list, top: top, profile: profile, sphereVotes: sphereVotes, SPHERES: SPHERES,
    voiceButtons: voiceButtons, bindVoice: bindVoice, stopVoice: stopVoice, paintStatus: paintStatus, statusOf: statusOf };
})();
