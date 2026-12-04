#!/usr/bin/env python3
"""Builds the home page and the Identity / Purpose / Skills pages of uriahlyford.com into public/.
Run: python3 uriahlyford/site-src/build.py   (then commit the output). The story page has its own build (story-src/)."""
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400..900&family=Hanken+Grotesk:wght@300..800&family=Caveat:wght@500..700&family=Kantumruy+Pro:wght@400..700&display=swap'
SPARK = '<svg class="spark" width="22" height="22" viewBox="0 0 100 100" aria-hidden="true"><g stroke="currentColor" stroke-width="11" stroke-linecap="round"><line x1="50" y1="8" x2="50" y2="92"/><line x1="8" y1="50" x2="92" y2="50"/><line x1="20.3" y1="20.3" x2="79.7" y2="79.7"/><line x1="79.7" y1="20.3" x2="20.3" y2="79.7"/></g></svg>'
NAV = [('identity', '/identity/', 'Identity'), ('purpose', '/purpose/', 'Purpose'), ('skills', '/skills/', 'Skills'), ('teaching', '/#teaching', 'Teachings'), ('story', '/story/', 'Our story')]


def page(path, title, desc, body, here='', scripts=(), cls=''):
    nav = ''.join('<a href="%s"%s>%s</a>' % (u, ' aria-current="page"' if k == here else '', n) for k, u, n in NAV)
    js = ''.join('<script src="%s" defer></script>\n' % s for s in scripts)
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://uriahlyford.com{path}">
<meta property="og:image" content="https://uriahlyford.com/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#faf6f0" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17150f" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="{FONTS}"></noscript>
<link rel="stylesheet" href="/site.css">
<script src="/i18n.js"></script>
</head>
<body{' class="%s"' % cls if cls else ''}>

<header class="top">
  <div class="wrap top-in">
    <a class="brandmark" href="/" aria-label="Uriah Lyford, home">{SPARK}<span>Uriah Lyford</span></a>
    <nav class="links" aria-label="Sections">{nav}<button type="button" class="lang-btn" data-lang-toggle data-noi18n>ខ្មែរ</button><a class="btn primary small" href="/#contact">Say hi</a></nav>
  </div>
</header>

<main id="top">
{body}
</main>

<footer class="foot">
  <div class="wrap foot-in">
    <p class="hand">God bless, Uriah</p>
    <nav class="social" aria-label="Follow along">
      <a href="https://www.facebook.com/pouyoury/" rel="noopener">Facebook</a>
      <a href="https://instagram.com/you_ry_khmer" rel="noopener">Instagram</a>
      <a href="https://tiktok.com/@uriahlyford" rel="noopener">TikTok</a>
      <a href="https://us11.campaign-archive.com/home/?u=a14d0779041fb6cad0f828a04&amp;id=a0ec16db6a" rel="noopener">Email updates</a>
    </nav>
    <p class="muted small">© <span id="yr">2026</span> Uriah Lyford · Cambodia</p>
  </div>
</footer>
<script>document.getElementById('yr').textContent = new Date().getFullYear();</script>
{js}<script src="/motion.js" defer></script>
</body>
</html>
'''
    out = os.path.join(ROOT, path.strip('/'), 'index.html')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w').write(html)


def steps(on):
    items = [('identity', '/identity/', 'Identity', 'who you are'), ('purpose', '/purpose/', 'Purpose', 'what you\'re made for'), ('skills', '/skills/', 'Skills', 'how you\'ll do it')]
    return '<nav class="g-steps" aria-label="The three steps">' + ''.join(
        '<a href="%s"%s><b>%d</b><span>%s<small>%s</small></span></a>' % (u, ' class="on" aria-current="step"' if k == on else '', i + 1, n, s) for i, (k, u, n, s) in enumerate(items)) + '</nav>'


def panels(items):
    """The short teaching: three panels, each one idea, one picture-word, the references."""
    return '<div class="t-panels">' + ''.join(
        f'<article class="t-panel" data-reveal="card" style="--d:{i * 90}ms"><p class="t-n">{i + 1}</p><p class="t-word">{w}</p><h3>{h}</h3><p>{p}</p><p class="t-ref">{r}</p></article>'
        for i, (w, h, p, r) in enumerate(items)) + '</div>'


def tool(href, key, n, title, text, meta, cta):
    return (f'<a class="g-tool" href="{href}" data-reveal="card"><p class="tag">{meta}</p><h3>{title}</h3><p>{text}</p>'
            f'<p class="g-tool-foot"><span class="g-status" data-done="{key}" data-todo="{n}"></span><span class="more" data-cta="{key}" data-again="See my results →">{cta} →</span></p></a>')


def hub_hero(on, eyebrow, h1, lead, hand=''):
    return f'''  <section class="g-hero-sec">
    <div class="wrap">
      {steps(on)}
      <p class="eyebrow">{eyebrow}</p>
      <h1>{h1}</h1>
      <p class="lead measure">{lead}</p>
      {'<p class="hand">' + hand + '</p>' if hand else ''}
    </div>
  </section>'''


def tool_page(path, on, back, back_name, eyebrow, h1, lead, attr, scripts, title, desc):
    body = f'''  <section class="g-tool-sec">
    <div class="wrap narrow-tool">
      <p class="g-crumb"><a href="{back}">← {back_name}</a></p>
      <p class="eyebrow">{eyebrow}</p>
      <h1>{h1}</h1>
      <p class="lead measure">{lead}</p>
      <div id="tool"{attr}><noscript><p class="g-card">This tool needs JavaScript turned on.</p></noscript></div>
      <p class="g-private">🔒 Your answers stay on this device. Nothing is sent to us, and there is no account.</p>
    </div>
  </section>'''
    page(path, title, desc, body, here=on, scripts=['/grow/core.js'] + scripts, cls='grow-page')


D = '/grow/data/'

# ---------------------------------------------------------------- Identity
page('/identity/', 'Identity · who you are · Uriah Lyford',
     'Find out how God made you: a short teaching on who you are in Christ, then three free tests for your personality type, your strengths and your gifts.',
     hub_hero('identity', 'Step 1 · Identity', 'You are someone before you do anything.',
              'Before Jesus preached one sermon or healed one person, the Father said over him, "This is my Son, whom I love." Identity comes first. Then purpose. Then skills. Most of us try it backwards and wonder why we\'re tired.',
              'Start here.') + f'''
  <section class="band">
    <div class="wrap">
      <p class="eyebrow">A very short teaching</p>
      <h2>Who God says you are</h2>
      {panels([
          ('Loved.', 'A child of God, first', 'You don\'t earn it by doing well and you don\'t lose it by doing badly. His Spirit tells our spirit that we are God\'s children. Everything else you find on this site sits on top of that.', 'Matthew 3:17 · 1 John 3:1 · Romans 8:15–16'),
          ('Designed.', 'Made on purpose', 'God knit you together. The way you think, what you notice, what comes easily to you: none of it is an accident, and none of it is a mistake. You are his workmanship.', 'Psalm 139:13–14 · Ephesians 2:10'),
          ('Equipped.', 'Given gifts to give away', 'He prepared good works for you and put in you what they need. So lead from your strengths, not from comparison, and remember a gift is for the people around you. Nobody has all of them. That\'s why we need each other.', 'Ephesians 2:10 · Ephesians 4:11–12 · 1 Corinthians 12'),
      ])}
    </div>
  </section>
  <section>
    <div class="wrap">
      <p class="eyebrow">Three free tests</p>
      <h2>See how he made you</h2>
      <p class="lead measure">Do them in any order, and stop whenever you like: your place is saved. A test can\'t tell you who you are. Only your Father can. But these give you words for what he put in you.</p>
      <div class="g-tools">
        {tool('/identity/type/', 'type', '40 questions · 8 minutes', 'Your personality type', 'Sixteen types, four letters. How you get energy, take in the world, decide and plan, and what that looks like at your best, under stress and with God.', 'Personality', 'Find my type')}
        {tool('/identity/strengths/', 'strengths', '102 choices · 15 minutes', 'Your top five strengths', 'Thirty-four strengths in four groups. Find the five you lead with, how to use each one, what to watch for, and who you need beside you.', 'GP Strengths', 'Find my strengths')}
        {tool('/identity/gifts/', 'gifts', '30 questions · 6 minutes', 'Your five-fold gifts', 'Apostle, prophet, evangelist, shepherd, teacher. Everyone has some of each. See which two you lean into and how they build others up.', 'Ephesians 4:11', 'Find my gifts')}
      </div>
      <p class="g-private">🔒 Your answers stay on this device. Nothing is sent to us, and there is no account.</p>
      <div class="g-onward" data-reveal="up"><p class="hand">Know who you are?</p><a class="btn primary" href="/purpose/">Next: purpose →</a></div>
    </div>
  </section>''', here='identity', scripts=['/grow/core.js'], cls='grow-page')

tool_page('/identity/type/', 'identity', '/identity/', 'Identity', 'Identity · Personality', 'Your personality type',
          'Not a box to live in. A mirror, so you can thank God for how he made you and understand people who are nothing like you.',
          ' data-tool="type"', [D + 'personality.js', D + 'deeper-types.js', '/grow/tests.js'],
          'Personality type test, free · Uriah Lyford', 'A free 40-question personality test: your four-letter type, your strengths, what to watch for, and where you may fit. No sign-up.')
tool_page('/identity/strengths/', 'identity', '/identity/', 'Identity', 'Identity · GP Strengths', 'Your top five strengths',
          'You will go further building on what God put in you than fixing what he didn\'t. Find your five, then use them to serve.',
          ' data-tool="strengths"', [D + 'gpstrengths.js', D + 'deeper-strengths.js', '/grow/tests.js'],
          'Strengths test, free · Uriah Lyford', 'A free strengths test: 34 strengths, your top five, how to use them and who you need beside you. No sign-up.')
tool_page('/identity/gifts/', 'identity', '/identity/', 'Identity', 'Identity · Ephesians 4:11', 'Your five-fold gifts',
          'Christ gave apostles, prophets, evangelists, shepherds and teachers to equip his people. Which ones do you lean into?',
          ' data-tool="gifts"', [D + 'apest.js', '/grow/tests.js'],
          'Five-fold gifts test (APEST), free · Uriah Lyford', 'A free five-fold ministry gifts test from Ephesians 4:11: apostle, prophet, evangelist, shepherd, teacher. No sign-up.')

# ---------------------------------------------------------------- Purpose
page('/purpose/', 'Purpose · what you\'re made for · Uriah Lyford',
     'Find your purpose: a short teaching on calling and what it costs, a Wheel of Life check, and a guided life plan you can write or speak in English or Khmer.',
     hub_hero('purpose', 'Step 2 · Purpose', 'What did God make you for?',
              'Not "what do I want to be?" Anyone can answer that, and the answer usually has a nice car in it. The better question is who made you, who he\'s sending you to, and what you\'re willing to carry to get there.',
              'Ask him. He answers.') + f'''
  <section class="band">
    <div class="wrap">
      <p class="eyebrow">A very short teaching</p>
      <h2>A purpose worth your life</h2>
      {panels([
          ('Received.', 'You don\'t invent it', 'We are God\'s workmanship, made for good works he prepared before we showed up. You make plans, and that\'s good. But the Lord sets your steps. So start by listening.', 'Ephesians 2:10 · Proverbs 16:9 · John 10:27'),
          ('Costly.', 'It has a cross in it', 'We are God\'s children and his heirs, "if indeed we share in his sufferings." If your purpose costs you nothing, it\'s probably just a wish. Jesus said to take up your cross every day. The joy is on the other side of the yes.', 'Romans 8:17 · Luke 9:23 · Hebrews 12:2'),
          ('For others.', 'The least, the last, the lost', 'The shepherd left the ninety-nine for the one. What we do for the least, we do for him. So look for the people nobody is going to: the poor, the forgotten, the nations that haven\'t heard. Your purpose lives there.', 'Luke 15:4 · Matthew 25:40 · Matthew 28:19'),
      ])}
    </div>
  </section>
  <section>
    <div class="wrap">
      <p class="eyebrow">Two free tools</p>
      <h2>See where you are, then write where you\'re going</h2>
      <div class="g-tools two-up">
        {tool('/purpose/wheel/', 'wheel', '18 parts of life · 5 minutes', 'Your two wheels of life', 'The outer wheel is the life people can see: faith, family, health, money, work. The inner wheel is the heart underneath: joy, peace, healing, hope. Score each one honestly and set a goal for the lowest.', 'Wheel of Life', 'Check my wheels')}
        {tool('/purpose/plan/', 'plan', '10 chapters · 30 minutes or more', 'Write your life plan', 'Guided writing, one chapter at a time: where you\'ve come from, how God made you, what breaks your heart, what it will cost, five years from now, the end of the story, and this year\'s three goals. Speak it or type it, in English or Khmer.', 'Life plan', 'Start writing')}
      </div>
      <p class="g-private">🔒 Your answers stay on this device. Nothing is sent to us, and there is no account.</p>
      <div class="g-onward" data-reveal="up"><p class="hand">Got a direction?</p><a class="btn primary" href="/skills/">Next: skills →</a></div>
    </div>
  </section>''', here='purpose', scripts=['/grow/core.js'], cls='grow-page')

tool_page('/purpose/wheel/', 'purpose', '/purpose/', 'Purpose', 'Purpose · Wheel of Life', 'Your two wheels of life',
          'Love the Lord your God with all your heart, soul, mind and strength (Mark 12:30). Here\'s an honest look at all of it: the life you can see and the heart underneath.',
          '', ['/grow/wheel.js'],
          'Wheel of Life, free · Uriah Lyford', 'A free Wheel of Life: score nine outer and nine inner parts of your life from 1 to 10, see your wheel, and set a goal for the lowest. No sign-up.')
tool_page('/purpose/plan/', 'purpose', '/purpose/', 'Purpose', 'Purpose · Life plan', 'Write your life plan',
          'Ten short chapters. Speak or type, in English or Khmer. At the end you\'ll have a life plan you can print and a purpose in one sentence.',
          '', [D + 'personality.js', D + 'gpstrengths.js', D + 'apest.js', '/grow/plan.js'],
          'Write your life plan, free · Uriah Lyford', 'A free guided life plan: write or speak your story, your calling, what it will cost, your five-year vision and this year\'s goals. English or Khmer. No sign-up.')

# ---------------------------------------------------------------- Skills
page('/skills/', 'Skills · how you\'ll do it · Uriah Lyford',
     'Build a personal growth plan: pick where you want to serve and the work that pulls at you, and get free courses, books and a 12-week internship in a box. A DTS comes first.',
     hub_hero('skills', 'Step 3 · Skills', 'Now get good at it.',
              'A calling without skill stays a dream, and skill without a calling is just a career. God gave the servants talents and expected them to do something with them. So here\'s a plan to grow, built from what you chose, and almost all of it is free.',
              'Faithful with little, first.') + f'''
  <section class="band">
    <div class="wrap">
      <p class="eyebrow">A very short teaching</p>
      <h2>Why skill is spiritual</h2>
      {panels([
          ('Faithful.', 'Use what he gave you', 'Three servants, three amounts. The master didn\'t compare them. He asked each one what he did with what he had. Start with what\'s in your hand.', 'Matthew 25:14–30 · Luke 16:10'),
          ('Skilled.', 'Do it well', 'David shepherded Israel with a true heart and skilful hands. You need both. Someone skilled in their work will stand before kings, and the people you serve deserve your best, not just your good intentions.', 'Psalm 78:72 · Proverbs 22:29 · Colossians 3:23'),
          ('Together.', 'Learn from someone', 'Jesus didn\'t hand out a course. He said "follow me" and did life with twelve people. Find someone ahead of you, and someone behind you. What you learn, pass on.', 'Mark 3:14 · 2 Timothy 2:2'),
      ])}
    </div>
  </section>
  <section class="g-tool-sec">
    <div class="wrap narrow-tool">
      <p class="eyebrow">Your growth plan</p>
      <h2>Build yours</h2>
      <div id="tool"><noscript><p class="g-card">This tool needs JavaScript turned on.</p></noscript></div>
      <p class="g-private">🔒 Your choices stay on this device. Nothing is sent to us, and there is no account.</p>
    </div>
  </section>''', here='skills', scripts=[D + 'deeper-types.js', D + 'deeper-strengths.js', D + 'apest.js', D + 'spheres.js', '/grow/core.js', '/grow/skills.js'], cls='grow-page')

# ---------------------------------------------------------------- Home
BIG_SPARK = SPARK.replace('class="spark" width="22" height="22"', 'class="hero-spark" width="116" height="116"')
page('/', 'Uriah Lyford · Identity, purpose, skills',
     'Free tools and teachings to help you know who you are in Christ, find what God made you for, and get equipped to do it. From the Lyford family in Cambodia.',
     f'''  <section class="hero hi">
    <div class="wrap hero-in">
      <div>
        <p class="hand hi-hand"><span>Hey friend</span> <span class="wave" aria-hidden="true" data-noi18n>👋</span> <span class="kh hi-kh kh-only-en" lang="km" data-noi18n>សួស្តី!</span></p>
        <h1>I\'m Uriah.</h1>
        <p class="hi-sub">I help young people know who they are, find what they\'re made for, and get equipped to do it.</p>
        <p class="lead">I\'m a missionary in Cambodia with my wife Naomi and our girls, Abi &amp; Cc. A good father helps his kids understand who they are, find their purpose, and learn the skills to live it. That\'s how God fathers us, and this site is our toolbox for that journey. Everything here is free.</p>
        <div class="row">
          <a class="btn primary" href="/identity/">Start here: who am I?</a>
          <a class="btn ghost" href="#about">Meet the family</a>
        </div>
        <ul class="hi-chips" aria-label="What\'s here">
          <li>🧭 3 free tests</li><li>✍️ A life plan</li><li>🌱 A growth plan</li><li>🎓 3 teachings</li>
        </ul>
      </div>
      <figure class="hi-photos">
        <img class="hi-main" src="/img/family.jpg" width="900" height="1350" alt="Uriah, Naomi and their two girls smiling on a tree-lined path">
        <img class="hi-small" src="/img/uriah-speaking.jpg" width="640" height="960" alt="Uriah laughing on stage with a microphone">
        {BIG_SPARK}
        <figcaption class="hand">Uriah, Naomi, Abi &amp; Cc</figcaption>
      </figure>
    </div>
  </section>

  <section id="path" class="band">
    <div class="wrap">
      <p class="eyebrow">Start here</p>
      <h2>Three steps, in this order</h2>
      <p class="lead measure">Most of us try it backwards: skills first, then a purpose, and we hope an identity shows up somewhere along the way. A father starts with who you are.</p>
      <div class="pillars">
        <a class="pillar tint-blue" href="/identity/" data-reveal="card">
          <p class="pillar-n">1</p>
          <h3>Identity</h3>
          <p class="kh-sub pillar-kh" lang="km" data-noi18n>អត្តសញ្ញាណ</p>
          <p class="pillar-q">Who am I?</p>
          <p>A child of God before anything else, designed on purpose and given gifts. A short teaching, then three tests.</p>
          <ul class="pillar-list">
            <li>Personality type <span class="g-status" data-done="type"></span></li>
            <li>Top five strengths <span class="g-status" data-done="strengths"></span></li>
            <li>Five-fold gifts <span class="g-status" data-done="gifts"></span></li>
          </ul>
          <span class="more">Begin here →</span>
        </a>
        <a class="pillar tint-gold" href="/purpose/" data-reveal="card" style="--d:100ms">
          <p class="pillar-n">2</p>
          <h3>Purpose</h3>
          <p class="kh-sub pillar-kh" lang="km" data-noi18n>គោលបំណង</p>
          <p class="pillar-q">What am I made for?</p>
          <p>What breaks your heart, who he\'s sending you to, and what you\'re willing to lay down. Written or spoken, in English or Khmer.</p>
          <ul class="pillar-list">
            <li>Wheel of Life <span class="g-status" data-done="wheel"></span></li>
            <li>Your life plan <span class="g-status" data-done="plan"></span></li>
          </ul>
          <span class="more">Find your purpose →</span>
        </a>
        <a class="pillar tint-green" href="/skills/" data-reveal="card" style="--d:200ms">
          <p class="pillar-n">3</p>
          <h3>Skills</h3>
          <p class="kh-sub pillar-kh" lang="km" data-noi18n>ជំនាញ</p>
          <p class="pillar-q">How do I get there?</p>
          <p>A growth plan from what you chose: a DTS first, then free courses, books, and a 12-week internship in a box.</p>
          <ul class="pillar-list">
            <li>Your growth plan <span class="g-status" data-done="skills"></span></li>
          </ul>
          <span class="more">Get equipped →</span>
        </a>
      </div>
      <p class="g-private">🔒 Everything you answer stays on your own device. We never see it.</p>
    </div>
  </section>

  <section id="explore">
    <div class="wrap">
      <p class="eyebrow">Explore</p>
      <h2>Pick what you need today</h2>
      <div class="explore">
        <a class="ex tint-blue" href="/identity/type/"><span class="ex-i" aria-hidden="true">🧭</span><b>Personality type</b><small>40 questions · 8 min</small></a>
        <a class="ex tint-gold" href="/identity/strengths/"><span class="ex-i" aria-hidden="true">💪</span><b>Top five strengths</b><small>102 choices · 15 min</small></a>
        <a class="ex tint-pink" href="/identity/gifts/"><span class="ex-i" aria-hidden="true">🎁</span><b>Five-fold gifts</b><small>30 questions · 6 min</small></a>
        <a class="ex tint-green" href="/purpose/wheel/"><span class="ex-i" aria-hidden="true">🎡</span><b>Wheel of Life</b><small>Where am I now?</small></a>
        <a class="ex tint-gold" href="/purpose/plan/"><span class="ex-i" aria-hidden="true">✍️</span><b>Write a life plan</b><small>Speak or type · English or Khmer</small></a>
        <a class="ex tint-green" href="/skills/"><span class="ex-i" aria-hidden="true">🌱</span><b>My growth plan</b><small>A DTS, free courses, books</small></a>
        <a class="ex tint-blue" href="#teaching"><span class="ex-i" aria-hidden="true">🎓</span><b>Free teachings</b><small>Slides and apps to use</small></a>
        <a class="ex tint-pink" href="/story/"><span class="ex-i" aria-hidden="true">📖</span><b>Our story</b><small>2003 to now, year by year</small></a>
      </div>
    </div>
  </section>

  <section id="khmer" class="kh-band kh-only-en">
    <div class="wrap kh-band-in">
      <p class="kh kh-big" lang="km" data-noi18n>គេហទំព័រនេះនិយាយភាសាខ្មែរ</p>
      <div>
        <p class="lead"><b>This site speaks Khmer.</b> Cambodia is home for us, and Khmer is a beautiful language that deserves good tools. Every test, the life plan and the growth plan work in Khmer, and you can speak your life plan in Khmer too.</p>
        <p><button type="button" class="btn primary" data-lang-toggle data-noi18n>ខ្មែរ</button></p>
      </div>
    </div>
  </section>

  <section id="teaching" class="band">
    <div class="wrap">
      <p class="eyebrow">Teachings</p>
      <h2>Three teachings, free to use</h2>
      <img class="banner" src="/img/preaching.jpg" width="1600" height="1067" loading="lazy" alt="An outdoor stage and a crowd of young people in a Cambodian city">
      <p class="lead measure">Each one is a week in a DTS or a weekend with a church or youth group, with the slides and an app so it keeps going after the week is over. Take them and use them with your people. No need to ask.</p>
      <div class="teachings">
        <article class="teach">
          <img class="teach-cover" src="/img/called-cover.jpg" width="1280" height="720" loading="lazy" alt="The first slide of Called: The Call, Day 1, Child of God">
          <p class="tag">5 days · English &amp; Khmer</p>
          <h3>Called</h3>
          <p>Your calling, starting with who you are before what you do.</p>
          <ol class="days">
            <li><b>A child of God</b> whose you are</li>
            <li><b>Designed</b> how God made you</li>
            <li><b>Formed</b> your story</li>
            <li><b>Healthy on the journey</b> your two wheels of life</li>
            <li><b>Sent</b> the call, and a 2 and 5-year commitment</li>
          </ol>
          <p class="app-line"><b>The app: GonPreah.</b> Type, strengths and gifts, a life plan and habits, done together in teams.</p>
          <div class="row">
            <!-- TODO: switch to https://app.gonpreah.org once that domain is connected to the gonpreah-app site -->
            <a class="btn primary" href="https://gonpreah-app.netlify.app" rel="noopener">Open the app</a>
            <a class="btn ghost" href="/teachings/called-slides.pdf" download>Download the slides <small>PDF · 9 MB</small></a>
          </div>
        </article>
        <article class="teach">
          <img class="teach-cover" src="/img/lordship-cover.jpg" width="1280" height="720" loading="lazy" alt="The first slide of Lordship: Lordship as a lifestyle, all in and full of joy">
          <p class="tag">5 days · with Naomi</p>
          <h3>Lordship: All In, Full of Joy</h3>
          <p>A week in James on my plan versus God\'s plan: laying things down, picking things up, and finding out that surrender is where the joy is.</p>
          <ul class="ticks">
            <li>One chapter of James a day</li>
            <li>My plan vs God\'s plan, area by area</li>
            <li>A commitment with 30 and 90-day check-ins</li>
          </ul>
          <p class="app-line"><b>The app: Lordship.</b> The wheel, my plan vs God\'s plan, lay down and take up. Open to anyone, no class code needed.</p>
          <div class="row">
            <a class="btn primary" href="https://ymlordship.netlify.app/?church" rel="noopener">Open the app</a>
            <a class="btn ghost" href="/teachings/lordship-slides.pdf" download>Download the slides <small>PDF · 11 MB</small></a>
          </div>
        </article>
        <article class="teach">
          <img class="teach-cover" src="/img/brand-cover.jpg" width="1280" height="720" loading="lazy" alt="The first slide of Create, don\'t just capture, in Khmer">
          <p class="tag">Social Media School</p>
          <h3>Brand From the Heart</h3>
          <p>For young Cambodian creators: a brand that starts with who God made you to be, then actually making things with it.</p>
          <ul class="ticks">
            <li>What a brand is and why</li>
            <li>Making short videos with Claude, in Khmer</li>
            <li>Create, don\'t just capture</li>
          </ul>
          <p class="app-line"><b>The app: Brand From the Heart.</b> Answer questions about who you are and get brand directions back, in English and Khmer.</p>
          <div class="row">
            <a class="btn primary" href="https://brand-from-the-heart.netlify.app" rel="noopener">Open the app</a>
            <a class="btn ghost" href="/teachings/brand-from-the-heart-slides.pdf" download>Download the slides <small>PDF · 3 MB</small></a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="about">
    <div class="wrap two">
      <div>
        <p class="eyebrow">Who we are</p>
        <h2>Hi, we\'re the Lyfords</h2>
        <img class="photo" src="/img/teaching-class.jpg" width="800" height="747" loading="lazy" alt="Uriah and Naomi teaching a small class of students around a table">
      </div>
      <div class="prose">
        <p>We\'re Uriah, Naomi, Abi &amp; Cc: a family, and missionaries with YWAM in Cambodia. Naomi and I both did our DTS back in 2003, and we\'ve each been around missions for about twenty years since. We spent fifteen of those on opposite sides of the world and finally found each other in 2018.</p>
        <p>Most of what we do isn\'t a classroom thing. It\'s coffee, long conversations, and helping someone take the next small step. Somebody did that for each of us, and honestly this site is just us trying to pass it on.</p>
        <p>Over the years I\'ve had the privilege of leading the teams that started YWAM Poipet, YWAM Siem Reap and Gon Preah. None of it was mine alone. Every one of them happened with a team, with good leaders over us, and with Jesus.</p>
        <p><a class="more" href="/story/">Read our whole story, year by year →</a></p>
      </div>
    </div>
    <div class="wrap">
      <div class="profiles">
        <article class="profile">
          <h3>Uriah</h3>
          <p>Grew up on Addy Street in Washougal, Washington. Met Jesus at 18, did a DTS in Honolulu, and was in Cambodia within months. Spent six years teaching English, learning Khmer and helping start a rural Bible school, then walked away for five years, and God brought me back. Led the team that pioneered YWAM Poipet in 2016, became a Cambodian citizen in 2022, and now talks about Jesus in Khmer with around two million Cambodians who follow along on social media. Also: runs half marathons, builds apps, and still loves a good Khmer New Year water fight.</p>
        </article>
        <article class="profile">
          <h3>Naomi</h3>
          <p>Born and raised on Oahu, a pastor\'s kid from Aiea. Five years in Chad leading a YWAM base and starting schools, two years in Malaysia starting a school for Burmese refugees (the UN noticed), and about five in Myanmar training teachers to start more schools. Has a Master of Arts in Strategic Leadership from Life Pacific University (through its Singapore program), is ordained with Foursquare, and was LPU\'s 2025 “Beyond Borders” Alumnus of the Year. The smartest and funniest person I know, and “Mommy Teacher” to our girls.</p>
        </article>
        <article class="profile kid">
          <h3>Abi</h3>
          <p class="hand own">in her own words</p>
          <p>Hi, I\'m Abi! I\'m 7 years old and I\'m in first grade. I\'m really good at both Khmer and English, I\'m the best English speaker in my class, and I\'m very talented.</p>
        </article>
        <article class="profile kid">
          <h3>Cc</h3>
          <p class="hand own">in her own words</p>
          <p>Hi, I\'m Cc! I\'m 6 years old and I\'m in kindergarten. I still like kindergarten more than first grade, because we have a reading tent and toys. They don\'t have any toys in first grade. I want the world to know.</p>
        </article>
      </div>
      <p class="kids-hi hand">Hello to everyone, from Abi and Cc! 👋</p>
      <h3 class="founded-h">Founded</h3>
      <div class="founded">
        <a class="found" href="https://ywamsiemreap.org" rel="noopener"><img src="/img/siem-reap.jpg" width="626" height="608" loading="lazy" alt="The YWAM Siem Reap campus from the air"><b>YWAM Siem Reap</b><small>2024 · where we live and lead now. Come do a DTS with us.</small><span>ywamsiemreap.org →</span></a>
        <a class="found" href="https://ywampoipet.org" rel="noopener"><img src="/img/poipet.jpg" width="900" height="516" loading="lazy" alt="The YDC Poipet building"><b>YWAM Poipet</b><small>2016 · our first campus, now led by Leakha.</small><span>ywampoipet.org →</span></a>
        <a class="found" href="https://gonpreah.org" rel="noopener"><img class="seal" src="/img/gonpreah-seal.jpg" width="416" height="452" loading="lazy" alt="The Gon Preah seal"><b>Gon Preah</b><small>“Child of God” in Khmer: a school, an app and a movement.</small><span>gonpreah.org →</span></a>
      </div>
    </div>
  </section>

  <section id="stories" class="impact">
    <div class="wrap">
      <p class="eyebrow">Stories</p>
      <h2>Why we do this</h2>
      <p class="lead measure">Honestly, the best part of all this is watching young Cambodians step into what God made them for. Here are a few of them.</p>
      <!-- TODO (Uriah): rewrite each story in your own words, and check the details (they were written from the photos). -->
      <div class="people">
        <article class="person">
          <div class="pair">
            <figure><img src="/img/story-sreyleak-then.jpg" width="600" height="520" loading="lazy" alt="Srey Leak smiling with a class of young children"><figcaption>Then</figcaption></figure>
            <figure><img src="/img/story-sreyleak-now.jpg" width="700" height="624" loading="lazy" alt="Srey Leak in her graduation gown with Uriah and Naomi"><figcaption>Now</figcaption></figure>
          </div>
          <h3>Srey Leak</h3>
          <p>Srey Leak taught one of our very first kids\' classes, back in the early days. Years later Naomi and I got to stand next to her at her own university graduation. So proud of her.</p>
        </article>
        <article class="person">
          <img src="/img/story-chanya.jpg" width="700" height="762" loading="lazy" alt="Chanya on a big outdoor stage, wearing an artist pass">
          <h3>Chanya</h3>
          <p>Chanya joined our staff in Poipet in 2019, singing and leading worship. Since then she\'s been on stage at a Franklin Graham outreach with 26,000 people, and we got to celebrate her graduation together as a family.</p>
        </article>
        <article class="person">
          <img src="/img/story-tinh.jpg" width="700" height="643" loading="lazy" alt="Tinh and Uriah in front of Angkor Wat">
          <h3>Tinh</h3>
          <p>Tinh has grown into one of our media leaders, from editing in the studio to leading our very first Social Media School.</p>
        </article>
      </div>
    </div>
  </section>

  <section id="writing" class="band">
    <div class="wrap">
      <p class="eyebrow">Our story</p>
      <h2>Twenty-three years, year by year</h2>
      <p class="lead measure">From a kid from Washougal doing a DTS in 2003, to walking away, to coming back, to meeting Naomi and raising two girls in Cambodia. All our old blog posts and newsletters in one timeline, the hard years included.</p>
      <div class="posts">
        <a class="post tint-blue" href="/story/#2008-elim"><time>2008</time><b>The school I\'d dreamed about for three years</b><span>Read →</span></a>
        <a class="post tint-gold" href="/story/#2015-kona"><time>2015</time><b>Getting my head back in the game</b><span>Read →</span></a>
        <a class="post tint-pink" href="/story/#2019-wedding"><time>2019</time><b>We got married in Myanmar</b><span>Read →</span></a>
        <a class="post tint-green" href="/story/#2025-war"><time>2025</time><b>Love in the middle of war</b><span>Read →</span></a>
      </div>
      <p><a class="btn primary" href="/story/">Read the whole story</a></p>
    </div>
  </section>

  <section id="contact">
    <div class="wrap two">
      <div>
        <p class="eyebrow">Contact</p>
        <h2>Let\'s talk</h2>
        <p class="lead">Stuck on one of the tools, got a question about a teaching, or just want to say hi? Send a note and I\'ll get back to you.</p>
      </div>
      <form class="form" name="contact" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="company">
        <input type="hidden" name="form-name" value="contact">
        <p class="hp"><label>Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label></p>
        <label>Your name<input name="name" required autocomplete="name"></label>
        <label>Email<input type="email" name="email" required autocomplete="email"></label>
        <label>What\'s it about?
          <select name="about">
            <option>Just saying hi</option>
            <option>The tools: identity, purpose, skills</option>
            <option>The teachings or the apps</option>
            <option>Doing a DTS in Cambodia</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Message<textarea name="message" rows="5" required></textarea></label>
        <button class="btn primary big" type="submit">Send</button>
      </form>
    </div>
  </section>''', scripts=['/grow/core.js'])
print('built')
