/* Scroll motion for uriahlyford.com: 3D reveals, parallax, a tilting hero photo, count-ups,
   a drawing timeline and a progress bar. Transforms and opacity only (GPU), one rAF loop.
   Nothing runs when the phone asks for reduced motion; without this script the page is simply static. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  // Safety net: whatever happens, nothing may stay hidden.
  const showAll = () => document.querySelectorAll('[data-reveal]:not(.in)').forEach(el => el.classList.add('in'));
  const bail = () => { root.classList.remove('motion'); showAll(); };
  if (!('IntersectionObserver' in window) || !window.CSS || !CSS.supports('transform', 'perspective(1px)')) return;
  addEventListener('error', bail);
  root.classList.add('motion');
  try {

  // 1. Mark what should reveal, with a stagger inside groups.
  const groups = ['.cards', '.teachings', '.founded', '.people', '.stats', '.stat-row', '.ways', '.profiles', '.story-stats', '.story-teasers'];
  groups.forEach(sel => document.querySelectorAll(sel).forEach(g => {
    [...g.children].forEach((c, i) => { c.setAttribute('data-reveal', 'card'); c.style.setProperty('--d', (i % 6) * 130 + 'ms'); });
  }));
  document.querySelectorAll('section h2, section .eyebrow, section .lead, .prose > p, .invite-band, .ent, .numbers-h, .yr-h, .founded-h, .video, .form')
    .forEach(el => { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', el.classList.contains('ent') ? 'side' : 'up'); });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
    if (e.target.querySelector('.stat-n')) e.target.querySelectorAll('.stat-n').forEach(countUp);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  let pending = [...document.querySelectorAll('[data-reveal]')];
  pending.forEach(el => io.observe(el));

  // 2. Count-ups for the impact numbers ("3M+", "126" ...).
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const m = el.textContent.trim().match(/^(\d+)(.*)$/); if (!m) return;
    const end = +m[1], suffix = m[2], t0 = performance.now(), dur = 1400;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suffix; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  // 3. Scroll-linked pieces, updated once per frame.
  const bar = document.createElement('div'); bar.className = 'scroll-bar'; document.body.appendChild(bar);
  const portrait = document.querySelector('.portrait');
  const heroText = document.querySelector('.hero-in > div');
  const banners = [...document.querySelectorAll('.banner, .ent-img, .found img:not(.seal), .person > img, .pair img, .two .photo')];
  banners.forEach(img => { // a clipping frame so the zoom stays inside the rounded corners
    const cs = getComputedStyle(img), w = document.createElement('div');
    w.className = 'zw'; w.style.borderRadius = cs.borderRadius; w.style.margin = cs.margin;
    if (cs.maxWidth !== 'none') w.style.maxWidth = cs.maxWidth;
    img.style.margin = '0'; img.before(w); w.appendChild(img);
  });
  const timeline = document.querySelector('.timeline');
  const drift = [...document.querySelectorAll('section h2, .yr-h')];
  let ticking = false, mx = 0, my = 0;

  function frame() {
    ticking = false;
    const vh = innerHeight, y = scrollY, max = root.scrollHeight - vh;
    // anything already above the fold shows, even if a jump skipped past it
    for (const el of pending) if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh * 0.92) { el.classList.add('in'); el.querySelectorAll('.stat-n').forEach(countUp); }
    pending = pending.filter(el => !el.classList.contains('in'));
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (portrait) {
      const p = Math.min(1, y / (vh * 0.9));
      portrait.style.transform = `perspective(800px) rotateY(${(-32 * p + mx * 14).toFixed(2)}deg) rotateX(${(16 * p - my * 10).toFixed(2)}deg) translateY(${(p * 130).toFixed(1)}px) scale(${(1 - p * 0.16).toFixed(3)})`;
    }
    if (heroText) { const p = Math.min(1, y / vh); heroText.style.transform = `translateY(${(p * -120).toFixed(1)}px) scale(${(1 - p * 0.08).toFixed(3)})`; heroText.style.opacity = (1 - p * 0.9).toFixed(3); }
    for (const img of banners) {
      const r = img.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 .. 1 around the middle of the screen
      img.style.transform = `scale(${(1.14 + Math.abs(p) * 0.16).toFixed(3)}) translateY(${(p * 56).toFixed(1)}px)`;
    }
    for (const h of drift) {
      const r = h.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      h.style.translate = `${(p * 60).toFixed(1)}px 0`;
    }
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      timeline.style.setProperty('--line', p.toFixed(4));
    }
  }
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  if (portrait && matchMedia('(hover: hover)').matches) {
    addEventListener('mousemove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; ask(); }, { passive: true });
  }
  frame();
  // if the reveals haven't started working shortly after load, show what's on screen (and everything, later)
  const onScreen = () => document.querySelectorAll('[data-reveal]:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); });
  setTimeout(onScreen, 1200);
  addEventListener('pageshow', onScreen);
  addEventListener('load', () => setTimeout(onScreen, 300));
  } catch (e) { bail(); }
})();
