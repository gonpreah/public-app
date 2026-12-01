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
