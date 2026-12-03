// uriahlyford.com: a quick check in a phone and a desktop browser.
// node tests/test-site.mjs   (needs playwright: npm install --no-save playwright)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = fileURLToPath(new URL('../public/', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  try { const b = await readFile(file); res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end('not found'); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✓' : '✗'} ${msg}`); if (!cond) fails++; };
const browser = await chromium.launch();
const shots = process.env.SHOTS;

for (const [name, vp, scheme] of [['phone', { width: 390, height: 844 }, 'light'], ['desktop', { width: 1280, height: 860 }, 'light'], ['phone-dark', { width: 390, height: 844 }, 'dark']]) {
  const page = await browser.newPage({ viewport: vp, colorScheme: scheme });
  page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(base + '/');
  ok(errors.length === 0, `${name}: no page errors`);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(over <= 0, `${name}: no sideways scroll (${over}px)`);
  const missing = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h)));
  ok(missing.length === 0, `${name}: every # link has a target ${missing.join(' ')}`);
  const small = await page.evaluate(() => [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter(e => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16).length);
  ok(small === 0, `${name}: form fields are 16px+ (no iPhone zoom)`);
  if (shots) await page.screenshot({ path: `${shots}/${name}.png`, fullPage: true });
  await page.close();
}

for (const [name, vp] of [['story-phone', { width: 390, height: 844 }], ['story-desktop', { width: 1280, height: 860 }]]) {
  const page = await browser.newPage({ viewport: vp });
  page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto(base + '/story/');
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(over <= 0, `${name}: no sideways scroll (${over}px)`);
  const missing = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h)));
  ok(missing.length === 0, `${name}: every year chip has its year ${missing.join(' ')}`);
  const broken = await page.evaluate(async () => (await Promise.all([...document.images].map(async i => { i.loading = 'eager'; await i.decode().catch(() => {}); return i.naturalWidth ? null : i.getAttribute('src'); }))).filter(Boolean));
  ok(broken.length === 0, `${name}: every photo loads ${broken.join(' ')}`);
  await page.close();
}
// Identity · Purpose · Skills: every page loads clean on a phone, and each tool works through to its result
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const errors = [];
  page.on('pageerror', e => errors.push(page.url() + ' ' + e));
  const over = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const answer = async (n, pick) => { await page.click('[data-go=start]'); for (let i = 0; i < n; i++) { await page.click('.q-opt >> nth=' + pick(i)); await page.waitForTimeout(200); } await page.waitForSelector('.g-result'); };
  for (const p of ['/identity/', '/identity/type/', '/identity/strengths/', '/identity/gifts/', '/purpose/', '/purpose/wheel/', '/purpose/plan/', '/skills/']) {
    await page.goto(base + p);
    const o = await over();
    ok(o <= 0, `${p}: no sideways scroll (${o}px)`);
  }
  await page.goto(base + '/identity/type/'); await answer(40, i => i % 7);
  ok(/[EI][SN][TF][JP]/.test(await page.textContent('.g-result h2')), 'the personality test gives a type');
  await page.goto(base + '/identity/strengths/'); await answer(102, i => (i * 3) % 5);
  ok(await page.locator('.g-strs .g-str').count() === 5, 'the strengths test gives a top five');
  await page.goto(base + '/identity/gifts/'); await answer(30, i => (i * 2 + 1) % 5);
  ok(await page.locator('.g-bars .g-bar').count() === 5, 'the gifts test shows all five gifts');
  await page.goto(base + '/purpose/wheel/');
  for (let k = 0; k < 9; k++) await page.click(`.w-row >> nth=${k} >> .w-dot >> nth=${(k * 4) % 10}`);
  await page.click('button[data-tab=i].btn');
  for (let k = 0; k < 9; k++) await page.click(`.w-row >> nth=${k} >> .w-dot >> nth=${(k * 7 + 2) % 10}`);
  ok(await page.locator('.w-low').count() === 5, 'the wheel shows the five lowest parts with a goal each');
  await page.goto(base + '/purpose/plan/');
  for (let c = 0; c < 10; c++) { for (const el of await page.$$('#tool textarea, #tool input[type=text]')) await el.fill('My words ' + c); await page.click('[data-go=next]'); }
  ok((await page.textContent('.d-doc')).includes('God made me My words 9'), 'the life plan ends in a plan with the purpose sentence');
  const small = await page.evaluate(() => [...document.querySelectorAll('input[type=text], textarea')].filter(e => parseFloat(getComputedStyle(e).fontSize) < 16).length);
  await page.goto(base + '/purpose/plan/#write');
  ok(small === 0 && await page.evaluate(() => [...document.querySelectorAll('#tool textarea')].every(e => parseFloat(getComputedStyle(e).fontSize) >= 16)), 'life plan boxes are 16px+ (no iPhone zoom)');
  await page.goto(base + '/skills/');
  await page.click('.s-opt >> nth=0'); await page.click('[data-go=roles]'); await page.click('.s-opt >> nth=0'); await page.click('[data-go=plan]');
  ok(await page.locator('.s-dts a[href*="ywamsiemreap.org"]').count() === 1 && await page.locator('.s-skill').count() >= 3, 'the growth plan starts with a DTS and lists skills with links');
  await page.goto(base + '/');
  ok((await page.$$eval('.g-status.is-done', a => a.length)) === 6, 'home shows all six tools done');
  ok(await over() <= 0, 'home with results: no sideways scroll');
  ok(errors.length === 0, `the tools run with no page errors ${errors.join(' | ')}`);
  await page.close();
}
// Khmer: the toggle switches the whole site, the tools still work, and switching back gives English
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const errors = []; page.on('pageerror', e => errors.push(page.url() + ' ' + e));
  const khmer = sel => page.evaluate(s => /[\u1780-\u17ff]/.test(document.querySelector(s).textContent), sel);
  await page.goto(base + '/');
  ok(await khmer('.hi-kh') && await khmer('#khmer'), 'the English home page carries some Khmer');
  await page.click('.links [data-lang-toggle]'); await page.waitForFunction(() => /[\u1780-\u17ff]/.test(document.querySelector('h1').textContent));
  ok(await khmer('.hi-sub') && await khmer('#path h2') && await khmer('.foot'), 'the toggle turns the home page Khmer');
  const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(o <= 0, `Khmer home: no sideways scroll (${o}px)`);
  await page.goto(base + '/identity/gifts/'); await page.waitForFunction(() => window.UL_KM);
  await page.click('[data-go=start]'); await page.waitForTimeout(300);
  ok(await khmer('.q-text'), 'test questions are in Khmer');
  for (let i = 0; i < 30; i++) { await page.click('.q-opt >> nth=' + ((i * 2 + 1) % 5)); await page.waitForTimeout(200); }
  await page.waitForSelector('.g-result'); await page.waitForTimeout(300);
  ok(await khmer('.g-result h2') && await khmer('.g-str'), 'test results are in Khmer');
  await page.goto(base + '/purpose/plan/'); await page.waitForFunction(() => window.UL_KM); await page.click('[data-go=next]'); await page.waitForTimeout(300);
  await page.fill('#tool textarea', 'My own English words');
  ok(await khmer('.p-field label') && await page.inputValue('#tool textarea') === 'My own English words', 'the life plan asks in Khmer and leaves what people write alone');
  await page.click('.links [data-lang-toggle]'); await page.waitForLoadState();
  ok(await page.evaluate(() => document.documentElement.lang) === 'en' && !(await khmer('h1')), 'the toggle switches back to English');
  ok(errors.length === 0, `Khmer runs with no page errors ${errors.join(' | ')}`);
  await page.close();
}
const homeText = (await readFile(join(root, 'index.html'), 'utf8')).replace(/<[^>]+>/g, ' ');
ok(!/\bI founded\b|between (us|the two of us)|3M\+/i.test(homeText) && /with a team/.test(homeText), 'home keeps the balance: who Uriah is, and that it was done with a team');

const storyHtml = await readFile(join(root, 'story', 'index.html'), 'utf8');
ok(!/weebly|campaign-archive|eepurl|mailchi\.mp/i.test(storyHtml), 'the story page links no old blog or Mailchimp');
const home = await readFile(join(root, 'index.html'), 'utf8');
for (const id of [...home.matchAll(/href="\/story\/#([a-z0-9-]+)"/g)].map(m => m[1])) ok(storyHtml.includes(`id="${id}"`), `home links to story entry ${id}`);

const html = await readFile(join(root, 'index.html'), 'utf8');
ok(/data-netlify="true"/.test(html) && /name="form-name" value="contact"/.test(html), 'the contact form is a Netlify form');
ok(!/@gmail\.com/i.test(html), 'no personal email address on the page');
for (const f of ['404.html', 'thanks.html', 'favicon.svg', 'site.css']) ok(await readFile(join(root, f)).then(() => true, () => false), `${f} exists`);

await browser.close(); server.close();
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
