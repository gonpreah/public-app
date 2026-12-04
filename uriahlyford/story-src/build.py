# Builds public/story/index.html (the "Our story" timeline) from entries_early.py and entries_later.py.
# Run: python3 uriahlyford/story-src/build.py   (no dependencies; the output is a plain static page)
import html, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from entries_early import EARLY
from entries_later import LATER

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public')
entries = sorted(EARLY + LATER, key=lambda e: (e['year'], 0 if e.get('track') == 'naomi' else 1))
# keep the source order inside a year (each file is already in date order)
order = {e['id']: i for i, e in enumerate(EARLY + LATER)}
entries.sort(key=lambda e: (e['year'], order[e['id']]))
years = []
for e in entries:
    if e['year'] not in years: years.append(e['year'])

def esc(s): return html.escape(s, quote=True)
def para(s): return '<p>' + esc(s) + '</p>'

SPARK = '<svg class="spark" width="22" height="22" viewBox="0 0 100 100" aria-hidden="true"><g stroke="currentColor" stroke-width="11" stroke-linecap="round"><line x1="50" y1="8" x2="50" y2="92"/><line x1="8" y1="50" x2="92" y2="50"/><line x1="20.3" y1="20.3" x2="79.7" y2="79.7"/><line x1="79.7" y1="20.3" x2="20.3" y2="79.7"/></g></svg>'
BY = {'Uriah': 'Uriah', 'Naomi': 'Naomi wrote this one', 'Both': 'Uriah &amp; Naomi'}
ERA = {2003: 'Called', 2009: 'Gone fishing', 2015: 'Back in the game', 2016: 'Poipet', 2019: 'Married with kids', 2024: 'Siem Reap'}

out = []
for y in years:
    ys = [e for e in entries if e['year'] == y]
    label = str(y)
    out.append(f'<section class="yr" id="y{y}"><h2 class="yr-h"><span>{label}</span>{f"<em>{ERA[y]}</em>" if y in ERA else ""}</h2>')
    for e in ys:
        img = f'<img class="ent-img" src="/img/story/{e["img"]}.jpg" alt="" loading="lazy">' if e.get('img') else ''
        cls = 'ent naomi' if e.get('track') == 'naomi' else 'ent'
        out.append(f'''<article class="{cls}" id="{e['id']}">
  <p class="ent-meta"><time>{esc(e['date'])}</time><span class="by">{BY[e['by']]}</span></p>
  <h3>{esc(e['title'])}</h3>
  {img}
  <p class="ent-sum">{esc(e['summary'])}</p>
  <details><summary>Read the story</summary>{''.join(para(p) for p in e['body'])}</details>
</article>''')
    out.append('</section>')

chips = ''.join(f'<a href="#y{y}">{y}</a>' for y in years)
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Our story · Uriah &amp; Naomi Lyford</title>
<meta name="description" content="Twenty-three years of missions, from a DTS in 2003 to two YWAM campuses in Cambodia: the Lyfords' story, year by year.">
<meta property="og:title" content="Our story · Uriah &amp; Naomi Lyford">
<meta property="og:description" content="Twenty-three years of missions, year by year.">
<meta property="og:image" content="https://uriahlyford.com/img/og.jpg">
<meta name="theme-color" content="#faf6f0" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17150f" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400..900&family=Hanken+Grotesk:wght@300..800&family=Caveat:wght@500..700&family=Kantumruy+Pro:wght@400..700&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400..900&family=Hanken+Grotesk:wght@300..800&family=Caveat:wght@500..700&family=Kantumruy+Pro:wght@400..700&display=swap"></noscript>
<link rel="stylesheet" href="/site.css">
<script src="/i18n.js"></script>
</head>
<body class="story-page">
<header class="top">
  <div class="wrap top-in">
    <a class="brandmark" href="/" aria-label="Uriah Lyford, home">{SPARK}<span>Uriah Lyford</span></a>
    <nav class="links" aria-label="Sections">
      <a href="/identity/">Identity</a>
      <a href="/purpose/">Purpose</a>
      <a href="/skills/">Skills</a>
      <a href="/#teaching">Teachings</a>
      <a href="/story/" aria-current="page">Our story</a>
      <button type="button" class="lang-btn" data-lang-toggle data-noi18n>ខ្មែរ</button><a class="btn primary small" href="/#contact">Say hi</a>
    </nav>
  </div>
</header>
<main id="top">
  <section class="story-hero">
    <div class="wrap">
      <p class="eyebrow">Our story</p>
      <h1>Twenty-three years of saying yes.</h1>
      <p class="lead measure">Naomi and I both did our DTS in 2003. She went to Chad, Malaysia and Myanmar. I went to Cambodia, walked away, and came back. In 2019 our stories became one. Here it is, year by year, pulled together from our old blog posts and newsletters.</p>
      <div class="story-stats">
        <p><b>2003</b><span>both of us did a DTS</span></p>
        <p><b>5</b><span>nations we've called home</span></p>
        <p><b>20</b><span>years or so in missions, each of us</span></p>
        <p><b>2</b><span>girls, Abi &amp; Cc</span></p>
      </div>
    </div>
  </section>
  <nav class="years" aria-label="Jump to a year"><div class="wrap years-in">{chips}</div></nav>
  <div class="wrap timeline">
{chr(10).join(out)}
  </div>
  <section class="story-end">
    <div class="wrap narrow">
      <p class="hand">…and we're not done yet.</p>
      <p class="lead">Thanks for reading. Everything we teach is free to take and use.</p>
      <p class="row" style="justify-content:center"><a class="btn primary" href="/identity/">Start with identity</a><a class="btn ghost" href="/#teaching">Grab the teachings</a><a class="btn ghost" href="/#contact">Say hi</a></p>
    </div>
  </section>
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <p class="hand">God bless, Uriah</p>
    <p class="muted small">© <span id="yr">2026</span> Uriah Lyford · Cambodia</p>
  </div>
</footer>
<script src="/motion.js" defer></script>
<script>document.getElementById('yr').textContent = new Date().getFullYear();</script>
</body>
</html>
'''
os.makedirs(os.path.join(ROOT, 'story'), exist_ok=True)
open(os.path.join(ROOT, 'story', 'index.html'), 'w').write(page)
print(len(entries), 'entries,', len(years), 'years')
