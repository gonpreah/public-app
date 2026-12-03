/* My two wheels of life (from the Called course, Day 4): the outer wheel, where a coach helps, and the inner wheel,
   where a counselor helps. Each spoke 1–10; then a goal for the lowest ones. Saved on the phone as Grow "wheel". */
(function () {
  var G = Grow, esc = G.esc, root = document.getElementById('tool'); if (!root) return;
  var OUT = [
    ['faith', 'Faith', 'How close and alive is your walk with God?', 'Spend 15 minutes with God every morning'],
    ['family', 'Family & marriage', 'How are things with the people closest to you at home?', 'Eat together with my family once a week, phones away'],
    ['friends', 'Friends & community', 'Do you have friends who really know you?', 'Meet one good friend every week'],
    ['health', 'Health & body', 'Sleep, food, exercise: how is your body doing?', 'Exercise three times a week'],
    ['money', 'Money', 'Do you spend, save and give wisely?', 'Save a little every month, and give the first part'],
    ['work', 'Work & ministry', 'Does your work or ministry fit how God made you?', 'Talk with my leader about a role that fits how God made me'],
    ['learn', 'Learning', 'Are you growing: a skill, a language, your studies?', 'Learn one new skill this year'],
    ['rest', 'Rest & fun', 'Do you rest, keep a sabbath and have fun?', 'Take one day a week to rest'],
    ['home', 'My home', 'Is where you live a place you can rest?', 'Make my room a place I can rest and pray']];
  var IN = [
    ['joy', 'Joy', 'Is there joy in your days, even when it\'s hard?', 'Write three things I\'m thankful for every evening'],
    ['peace', 'Peace', 'Is your heart mostly at peace, or anxious?', 'Give my worries to God in prayer every morning'],
    ['focus', 'Focus', 'Can you keep your mind on what matters?', 'Two focused hours a day, my phone in another room'],
    ['identity', 'Identity', 'Do you know you\'re God\'s child, loved before you do anything?', 'Read who God says I am every morning for 30 days'],
    ['secure', 'Secure attachment', 'Can you trust people, and let them close?', 'Share honestly with one safe person every week'],
    ['self', 'Being yourself with others', 'Can you stay close to people and still be yourself, and say no?', 'Practise saying a kind, clear no'],
    ['healing', 'Healing', 'Are old hurts healing, or still pulling you back?', 'Meet a counselor once a month'],
    ['forgive', 'Forgiveness', 'Have you forgiven the people who hurt you, and yourself?', 'Write a prayer forgiving someone (I don\'t have to send it)'],
    ['hope', 'Hope', 'Do you look ahead with hope?', 'Read my life plan again every Sunday']];
  window.GROW_WHEELS = { o: OUT, i: IN };

  var st = G.get('wheel') || { o: {}, i: {}, goals: {} }; st.o = st.o || {}; st.i = st.i || {}; st.goals = st.goals || {};
  var tab = 'o';
  function keep() { G.set('wheel', st); }
  function L(w) { return w === 'o' ? OUT : IN; }
  function complete(w) { return L(w).every(function (s) { return st[w][s[0]] >= 1; }); }

  function svg(w, size) {
    var list = L(w), n = list.length, c = size / 2, R = c - 62, tone = w === 'o' ? '#1f44ff' : '#e0930a', out = '';
    for (var ring = 2; ring <= 10; ring += 2) out += '<circle cx="' + c + '" cy="' + c + '" r="' + (R * ring / 10).toFixed(1) + '" fill="none" stroke="currentColor" stroke-opacity=".14"/>';
    var pts = [];
    list.forEach(function (s, k) {
      var a = -Math.PI / 2 + k * 2 * Math.PI / n, v = st[w][s[0]] || 0, x = c + Math.cos(a) * R, y = c + Math.sin(a) * R;
      out += '<line x1="' + c + '" y1="' + c + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-opacity=".14"/>';
      pts.push((c + Math.cos(a) * R * v / 10).toFixed(1) + ',' + (c + Math.sin(a) * R * v / 10).toFixed(1));
      var lx = c + Math.cos(a) * (R + 22), ly = c + Math.sin(a) * (R + 22);
      out += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="currentColor">' + esc(s[1].split(' ')[0].replace(',', '')) + (v ? ' ' + v : '') + '</text>';
    });
    out += '<polygon points="' + pts.join(' ') + '" fill="' + tone + '" fill-opacity=".28" stroke="' + tone + '" stroke-width="2.5" stroke-linejoin="round"/>';
    return '<svg class="g-wheel" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + (w === 'o' ? 'Outer' : 'Inner') + ' wheel">' + out + '</svg>';
  }
  function lowest() {
    var all = [];
    ['o', 'i'].forEach(function (w) { L(w).forEach(function (s) { if (st[w][s[0]]) all.push({ w: w, s: s, v: st[w][s[0]] }); }); });
    return all.sort(function (a, b) { return a.v - b.v; });
  }
  window.GROW_LOWEST = lowest;

  function draw() {
    var list = L(tab), done = complete('o') && complete('i');
    var rows = list.map(function (s) {
      var v = st[tab][s[0]] || 0, dots = '';
      for (var k = 1; k <= 10; k++) dots += '<button type="button" class="w-dot' + (k <= v ? ' on' : '') + '" data-s="' + s[0] + '" data-v="' + k + '" aria-label="' + esc(s[1]) + ' ' + k + ' of 10">' + k + '</button>';
      return '<div class="w-row"><p class="w-name"><b>' + esc(s[1]) + '</b><span>' + esc(s[2]) + '</span></p><div class="w-dots">' + dots + '</div></div>';
    }).join('');
    var low = done ? lowest().slice(0, 5).map(function (x) {
      var k = x.w + ':' + x.s[0], g = st.goals[k];
      return '<div class="w-low"><p><b>' + esc(x.s[1]) + ' · ' + x.v + '/10</b><span>' + (x.w === 'o' ? 'Outer wheel: a coach or mentor can help here.' : 'Inner wheel: a counselor or a wise friend can help here.') + '</span></p>' +
        '<label>My goal for this<input type="text" data-goal="' + k + '" value="' + esc(g == null ? x.s[3] : g) + '"></label></div>';
    }).join('') : '';
    root.innerHTML = '<div class="g-card"><div class="w-tabs" role="tablist"><button role="tab" aria-selected="' + (tab === 'o') + '" data-tab="o" class="' + (tab === 'o' ? 'on' : '') + '">Outer wheel<small>the life you can see</small></button>' +
      '<button role="tab" aria-selected="' + (tab === 'i') + '" data-tab="i" class="' + (tab === 'i' ? 'on' : '') + '">Inner wheel<small>the heart underneath</small></button></div>' +
      '<div class="w-grid"><div class="w-svg">' + svg(tab, 340) + '</div><div class="w-rows"><p class="g-hint">1 is empty, 10 is full. Be honest: nobody sees this but you.</p>' + rows + '</div></div>' +
      (tab === 'o' && !complete('i') ? '<p class="row"><button class="btn primary" data-tab="i">Now the inner wheel →</button></p>' : '') + '</div>' +
      (done ? '<div class="g-card"><p class="eyebrow">Start with your lowest</p><h2>A wheel rolls best when it\'s round</h2><p class="lead">You don\'t need to fix everything. Pick one or two of these, set a small goal, and tell someone.</p>' + low +
        '<div class="row"><a class="btn primary" href="/purpose/plan/">Write my life plan</a><button class="btn ghost" data-go="print">Print or save as PDF</button></div></div>' : '');
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-tab')) { tab = b.getAttribute('data-tab'); draw(); G.top(); }
    else if (b.classList.contains('w-dot')) { st[tab][b.getAttribute('data-s')] = Number(b.getAttribute('data-v')); st.at = G.today(); keep(); var y = window.scrollY; draw(); window.scrollTo(0, y); }
    else if (b.getAttribute('data-go') === 'print') window.print();
  });
  root.addEventListener('input', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-goal'); if (k) { st.goals[k] = e.target.value; keep(); } });
  draw();
})();
