/* Builds public/km.js, the Khmer dictionary i18n.js loads when Khmer is chosen.
   node uriahlyford/site-src/km-build.cjs      (needs playwright; run after site-src/build.py)
   1. Opens every page and walks every tool in English, collecting each piece of text the way i18n.js will look it up.
   2. Adds every string in the test data (all 16 types, all 34 strengths, both wheels, the plan, the skills catalog).
   3. Finds Khmer for each: site-src/km.json first (this site's own words), then the GonPreah app's dictionaries
      (../public/km.js: REVIEWED_KM read by native speakers, BUILTIN_KM, PENDING_KM; ../public/km-app.js: APP_KM).
   4. Writes public/km.js, and site-src/km-missing.json with whatever still has no Khmer. */
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http');
const { chromium } = require('playwright');
const SITE = path.join(__dirname, '..'), PUB = path.join(SITE, 'public'), APP = path.join(SITE, '..', 'public');
const norm = s => String(s).replace(/\s+/g, ' ').trim();
const wanted = s => /[A-Za-z]{2}/.test(s) && !/[ក-៿]/.test(s) && !/^https?:/.test(s) && s.length < 1200;

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(PUB, p), (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);

(async () => {
  const base = 'http://localhost:' + server.address().port, keys = new Set(), screen = new Set();
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const grab = async () => {
    const got = await page.evaluate(() => {
      const I = window.UL_I18N, screenOut = [document.title]; let out = screenOut;
      (function walk(el) {
        if (el.nodeType === 3) { out.push(el.nodeValue); return; }
        if (el.nodeType !== 1 || I.SKIP[el.tagName] || el.hasAttribute('data-noi18n') || (el.tagName === 'MAIN' && document.body.classList.contains('story-page'))) return;
        ['placeholder', 'aria-label', 'title', 'alt', 'data-todo', 'data-again'].forEach(a => { if (el.hasAttribute(a)) out.push(el.getAttribute(a)); });
        if (I.mixed(el)) { out.push(el.innerHTML); return; }
        for (let n = el.firstChild; n; n = n.nextSibling) walk(n);
      })(document.body);
      const data = []; out = data;
      const deep = (o, d) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object' && d < 8) Object.values(o).forEach(v => deep(v, d + 1)); };
      ['GP_PTYPES', 'GP_PAXES', 'GP_PQUESTIONS', 'GP_PGROUPS', 'GP_GSGROUPS', 'GP_GSTRENGTHS', 'GROW_WHEELS', 'GROW_PLAN_STEPS', 'GROW_CAT'].forEach(k => deep(window[k], 0));
      if (window.Grow) deep(Grow.SPHERES, 0);
      return { screen: screenOut, data };
    });
    got.screen.map(norm).filter(wanted).forEach(k => { keys.add(k); screen.add(k); });
    got.data.map(norm).filter(wanted).forEach(k => keys.add(k));
  };
  const go = async p => { await page.goto(base + p); await page.waitForTimeout(150); await grab(); };
  const answer = async (n, pick) => { await page.click('[data-go=start]'); await grab(); for (let i = 0; i < n; i++) { await page.click('.q-opt >> nth=' + pick(i)); await page.waitForTimeout(190); } await page.waitForSelector('.g-result'); await grab(); };
  for (const p of ['/', '/identity/', '/purpose/', '/thanks.html', '/404.html', '/story/']) await go(p);
  await go('/identity/type/'); await answer(40, i => i % 7);
  await go('/identity/strengths/'); await answer(102, i => (i * 3) % 5);
  await go('/identity/gifts/'); await answer(30, i => (i * 2 + 1) % 5);
  await go('/identity/type/'); await go('/identity/'); await go('/');
  await go('/purpose/wheel/');
  for (let k = 0; k < 9; k++) await page.click(`.w-row >> nth=${k} >> .w-dot >> nth=${(k * 4) % 10}`);
  await grab(); await page.click('button[data-tab=i].btn');
  for (let k = 0; k < 9; k++) await page.click(`.w-row >> nth=${k} >> .w-dot >> nth=${(k * 7 + 2) % 10}`);
  await grab();
  await go('/purpose/plan/');
  for (let c = 0; c < 10; c++) { await grab(); for (const el of await page.$$('#tool textarea, #tool input[type=text]')) await el.fill('x'); await grab(); await page.click('[data-go=next]'); }
  await grab();
  await go('/skills/');
  await page.click('.s-opt >> nth=0'); await grab(); await page.click('[data-go=roles]'); await grab();
  await page.click('.s-opt >> nth=0'); await page.click('[data-go=plan]'); await grab();
  await go('/'); await go('/purpose/'); await go('/skills/');
  await browser.close(); server.close();

  const ctx = {}; vm.createContext(ctx);
  for (const f of ['km.js', 'km-app.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx);
  const own = JSON.parse(fs.readFileSync(path.join(__dirname, 'km.json'), 'utf8'));
  const layers = [own.strings || {}, ctx.REVIEWED_KM, ctx.BUILTIN_KM, ctx.APP_KM, ctx.PENDING_KM].filter(Boolean);
  const dict = {}, missing = [];
  const story = new Set(); // the story's own long text stays English for now: only its header and footer are translated
  const find = k => { const l = layers.find(d => typeof d[k] === 'string' && d[k]); return l ? l[k] : null; };
  const rx = (own.patterns || []).map(r => new RegExp(r[0]));
  const pieces = k => { // the parts i18n.js will try when the whole label has no Khmer
    const out = [];
    for (const part of (k.includes(' · ') && !k.includes('<') ? k.split(' · ') : [k])) {
      const m = /^([^A-Za-z<]*)([\s\S]*?)(\s*[→↗]|\s\d+%|:)?$/.exec(part);
      out.push(m && (m[1] || m[3]) ? m[2] : part);
    }
    return out.filter(x => x && x !== k);
  };
  const skip = k => /^[a-z0-9_#:.\/-]+$/.test(k) || rx.some(r => r.test(k)) || (own.keep || []).includes(k);
  for (const k of [...keys].sort()) {
    const v = find(k); if (v) { dict[k] = v; continue; }
    const ps = pieces(k); let all = ps.length > 0;
    for (const x of ps) { const y = find(x); if (y) dict[x] = y; else if (wanted(x) && !skip(x)) all = false; }
    if (!all && screen.has(k) && !skip(k)) missing.push(ps.length && ps.every(x => !find(x)) && ps.length === 1 ? ps[0] : k);
  }
  for (const k of Object.keys(own.strings || {})) dict[k] = own.strings[k];
  fs.writeFileSync(path.join(PUB, 'km.js'), '/* Khmer for uriahlyford.com. BUILT by site-src/km-build.cjs: do not edit; change site-src/km.json and rebuild. */\nwindow.UL_KM=' + JSON.stringify(dict) + ';\nwindow.UL_KM_RX=' + JSON.stringify(own.patterns || []) + ';\n');
  fs.writeFileSync(path.join(__dirname, 'km-missing.json'), JSON.stringify(missing, null, 1));
  console.log(keys.size + ' strings, ' + Object.keys(dict).length + ' in Khmer, ' + missing.length + ' missing');
})();
