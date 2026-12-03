/* The three "how God made you" tools: personality type, GP Strengths, the five gifts.
   <div id="tool" data-tool="type|strengths|gifts">. One question a screen, saved as you go, results at the end. */
(function () {
  var G = Grow, esc = G.esc, root = document.getElementById('tool'); if (!root) return;
  var kind = root.getAttribute('data-tool');

  var T = {
    type: {
      title: 'Personality type', n: function () { return GP_PQUESTIONS.length; }, mins: 6,
      intro: 'Forty short statements. Say how true each one is of you, not how you wish you were. There are no good or bad types.',
      q: function (i) { var q = GP_PQUESTIONS[i]; return { id: q.id, html: '<p class="q-text">' + esc(q.text) + '</p>',
        opts: [[-3, 'Strongly disagree'], [-2, 'Disagree'], [-1, 'A little'], [0, 'Not sure'], [1, 'A little'], [2, 'Agree'], [3, 'Strongly agree']], scale: ['Disagree', 'Agree'] }; },
      score: function (a) { return gpPScore(a); }, result: typeResult
    },
    strengths: {
      title: 'GP Strengths', n: function () { return GP_GSPAIRS.length; }, mins: 15,
      intro: 'A hundred and two quick choices between two good things. Pick the side that is more like you. Go with your first answer, and take a break whenever you like: your place is saved.',
      q: function (i) { var p = GP_GSPAIRS[i], a = gpGSById(p[0]).statements[p[1]], b = gpGSById(p[2]).statements[p[3]];
        return { id: 'p' + i, html: '<div class="q-pair"><p class="q-side q-left">' + esc(a) + '</p><p class="q-side q-right">' + esc(b) + '</p></div>',
          opts: [[-2, 'Much more the first'], [-1, 'A bit more the first'], [0, 'Both the same'], [1, 'A bit more the second'], [2, 'Much more the second']], scale: ['The first', 'The second'] }; },
      score: function (a) { return gpGSScore(a); }, result: strengthsResult
    },
    gifts: {
      title: 'The five gifts', n: function () { return GP_APEST_Q.length; }, mins: 5,
      intro: 'Thirty statements about how you tend to serve. From Ephesians 4:11: apostle, prophet, evangelist, shepherd, teacher. Everyone has some of each, and the church needs all five.',
      q: function (i) { var q = GP_APEST_Q[i]; return { id: q.id, html: '<p class="q-text">' + esc(q.en) + '</p>',
        opts: [[1, 'Not me'], [2, 'Rarely'], [3, 'Sometimes'], [4, 'Often'], [5, 'That\'s me']], scale: ['Not me', 'That\'s me'] }; },
      score: function (a) {
        var ids = ['a', 'p', 'e', 's', 't'], sum = {}; ids.forEach(function (g) { sum[g] = 0; });
        for (var gi = 0; gi < ids.length; gi++) for (var i = 1; i <= 6; i++) { var v = Number(a[ids[gi] + i]); if ([1, 2, 3, 4, 5].indexOf(v) === -1) return null; sum[ids[gi]] += v; }
        var scores = {}; ids.forEach(function (g) { scores[g] = Math.round((sum[g] - 6) / 24 * 100); });
        return { scores: scores, top: ids.slice().sort(function (x, y) { return (sum[y] - sum[x]) || (ids.indexOf(x) - ids.indexOf(y)); }) };
      }, result: giftsResult
    }
  }[kind];
  if (!T) return;

  var st = G.get(kind) || { a: {}, i: 0 };
  if (!st.a) st.a = {};
  function keep() { G.set(kind, st); }

  function intro() {
    var started = Object.keys(st.a).length;
    root.innerHTML = '<div class="g-card g-intro"><p class="eyebrow">' + T.n() + ' questions · about ' + T.mins + ' minutes</p><h2>' + esc(T.title) + '</h2><p class="lead">' + esc(T.intro) + '</p>' +
      '<p class="g-hint">Your answers stay on this phone. Nothing is sent to us.</p>' +
      '<div class="row"><button class="btn primary" data-go="start">' + (started ? 'Carry on (' + started + ' of ' + T.n() + ')' : 'Start') + '</button>' +
      (started ? '<button class="btn ghost" data-go="reset">Start over</button>' : '') + '</div></div>';
  }
  function ask() {
    var i = Math.max(0, Math.min(st.i || 0, T.n() - 1)), q = T.q(i), cur = st.a[q.id];
    root.innerHTML = '<div class="g-card g-q"><div class="g-prog"><span style="width:' + Math.round(i / T.n() * 100) + '%"></span></div>' +
      '<p class="g-count">' + (i + 1) + ' of ' + T.n() + '</p>' + q.html +
      '<div class="q-opts q-n' + q.opts.length + '" role="radiogroup">' + q.opts.map(function (o) {
        return '<button type="button" role="radio" aria-checked="' + (cur === o[0]) + '" class="q-opt' + (cur === o[0] ? ' on' : '') + '" data-v="' + o[0] + '"><i></i><span>' + esc(o[1]) + '</span></button>'; }).join('') + '</div>' +
      '<p class="q-scale"><span>' + esc(q.scale[0]) + '</span><span>' + esc(q.scale[1]) + '</span></p>' +
      '<div class="row g-nav"><button class="btn ghost small" data-go="back"' + (i ? '' : ' disabled') + '>← Back</button><button class="btn ghost small" data-go="later">Save and finish later</button></div></div>';
  }
  function finish() {
    var r = T.score(st.a);
    if (!r) { // something unanswered: go to the first gap
      for (var i = 0; i < T.n(); i++) if (st.a[T.q(i).id] === undefined) { st.i = i; keep(); return ask(); }
      return ask();
    }
    st.result = r; st.at = G.today(); keep(); show();
  }
  function show() {
    root.innerHTML = T.result(st.result) + '<div class="g-card g-next"><h3>What next?</h3><div class="row">' + nextLinks() +
      '<button class="btn ghost" data-go="print">Print or save as PDF</button><button class="btn ghost" data-go="redo">Take it again</button></div></div>';
    G.top();
  }
  function nextLinks() {
    var order = ['type', 'strengths', 'gifts'], names = { type: 'Personality type', strengths: 'GP Strengths', gifts: 'The five gifts' };
    var todo = order.filter(function (k) { return k !== kind && !G.statusOf(k); });
    if (todo.length) return '<a class="btn primary" href="/identity/' + todo[0] + '/">Next: ' + names[todo[0]] + '</a>';
    return '<a class="btn primary" href="/purpose/">Now find your purpose</a>';
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var go = b.getAttribute('data-go');
    if (b.classList.contains('q-opt')) {
      var i = st.i || 0, q = T.q(i); st.a[q.id] = Number(b.getAttribute('data-v'));
      G.$$('.q-opt', root).forEach(function (x) { x.classList.toggle('on', x === b); });
      if (i + 1 >= T.n()) { keep(); return setTimeout(finish, 160); }
      st.i = i + 1; keep(); setTimeout(ask, 160); return;
    }
    if (go === 'start') { if (Object.keys(st.a).length >= T.n()) return finish(); ask(); G.top(); }
    else if (go === 'reset' || go === 'redo') { if (go === 'redo' && !confirm('Start again? Your results stay until you finish.')) return; st = { a: {}, i: 0, result: go === 'redo' ? st.result : undefined, at: st.at }; keep(); ask(); G.top(); }
    else if (go === 'back') { st.i = Math.max(0, (st.i || 0) - 1); keep(); ask(); }
    else if (go === 'later') { keep(); intro(); G.top(); }
    else if (go === 'print') window.print();
  });

  /* ---------------- results ---------------- */
  function bar(label, pct, color, right) { return '<div class="g-bar"><span class="g-bar-l">' + esc(label) + '</span><span class="g-bar-t"><i style="width:' + Math.max(4, pct) + '%;background:' + color + '"></i></span><span class="g-bar-r">' + esc(right) + '</span></div>'; }
  function block(h, body) { return body ? '<div class="g-block"><h4>' + esc(h) + '</h4>' + body + '</div>' : ''; }
  function p(s) { return s ? '<p>' + esc(s) + '</p>' : ''; }
  function sphereChips(ids) { return '<p class="g-chips">' + (ids || []).map(function (s) { return '<span class="g-chip">' + esc((G.SPHERES[s] || [s])[0]) + '</span>'; }).join('') + '</p>'; }

  function typeResult(r) {
    var ty = GP_PTYPES[r.type], gr = gpPGroupOf(r.type), d = (window.GP_PDEEP || {})[r.type] || {};
    var bars = GP_PAXES.map(function (ax) { var pct = r.scores[ax.id], a = pct > 50; return bar(ax.label, a ? pct : 100 - pct, gr.color, (a ? ax.aName : ax.bName) + ' ' + (a ? pct : 100 - pct) + '%'); }).join('');
    return '<div class="g-card g-result" style="--tone:' + gr.color + ';--tint:' + gr.tint + ';--tone-ink:' + gr.ink + '">' +
      '<div class="g-hero"><div class="g-ava">' + gpPAvatar(r.type, 'm', 120) + '</div><div><p class="eyebrow">Your type · ' + esc(gr.name) + '</p><h2>' + esc(ty.name) + ' <small>' + r.type + '</small></h2><p class="lead">' + esc(ty.tagline) + '</p></div></div>' +
      p(ty.about) + '<div class="g-bars">' + bars + '</div>' +
      '<div class="g-two">' + block('Your strengths', G.list(ty.strengths)) + block('Watch out for', G.list(ty.watch)) + '</div>' +
      block('At your best', p(d.best_en)) + block('With people', p(d.people_en)) + block('Under stress', p(d.stress_en)) + block('With God', p(d.god_en)) +
      block('Ways to grow', d.grow_en ? G.list(d.grow_en) : '') +
      block('Where you may shine', (d.spheres ? sphereChips(d.spheres) : '') + p(d.why_en) + (d.roles_en ? G.list(d.roles_en) : '')) +
      '<p class="g-hint">A type is a description, not a box. God made you more than four letters.</p></div>';
  }
  function strengthsResult(r) {
    var cards = r.top.map(function (id, i) {
      var s = gpGSById(id), g = gpGSGroup(id), d = (window.GP_GSDEEP || {})[id] || {};
      return '<details class="g-str" style="--tone:' + g.color + ';--tint:' + g.tint + ';--tone-ink:' + g.ink + '"' + (i === 0 ? ' open' : '') + '><summary><b>' + (i + 1) + '</b><span><strong>' + esc(s.name) + '</strong><em>' + esc(s.tagline) + '</em></span><small>' + esc(g.name) + '</small></summary>' +
        p(s.about) + '<div class="g-two">' + block('At its best', G.list(s.best)) + block('Watch out for', G.list(s.watch)) + '</div>' +
        block('Use it this month', p(d.use_en)) + block('A good partner', p(d.pair_en)) + block('Work it may fit', d.roles_en ? G.list(d.roles_en) : '') + '</details>';
    }).join('');
    var mix = {}; r.ranked.slice(0, 10).forEach(function (id) { var g = gpGSById(id).group; mix[g] = (mix[g] || 0) + 1; });
    var mixBars = GP_GSGROUPS.map(function (g) { return bar(g.name, (mix[g.id] || 0) * 10, g.color, (mix[g.id] || 0) + ' of your top 10'); }).join('');
    return '<div class="g-card g-result"><p class="eyebrow">Your Top 5</p><h2>How you get good work done</h2><p class="lead">These are the five that came out strongest. He has equipped you with them on purpose: lead with them, and find people strong where you are not.</p>' +
      '<div class="g-strs">' + cards + '</div>' + block('Your top ten by group', '<div class="g-bars">' + mixBars + '</div>') +
      block('The next five', '<p class="g-chips">' + r.ranked.slice(5, 10).map(function (id) { return '<span class="g-chip">' + esc(gpGSById(id).name) + '</span>'; }).join('') + '</p>') + '</div>';
  }
  function giftsResult(r) {
    function A(id) { return GP_APEST.filter(function (x) { return x.id === id; })[0]; }
    var bars = r.top.map(function (id) { var a = A(id); return bar(a.icon + ' ' + a.name_en, r.scores[id], a.color, r.scores[id] + '%'); }).join('');
    var two = r.top.slice(0, 2).map(function (id, i) {
      var a = A(id);
      return '<details class="g-str" style="--tone:' + a.color + ';--tint:' + a.tint + ';--tone-ink:' + a.ink + '" open><summary><b>' + a.icon + '</b><span><strong>' + esc(a.name_en) + ' · ' + esc(a.short_en) + '</strong><em>' + esc(a.tagline_en) + '</em></span><small>' + (i ? 'Second' : 'Strongest') + '</small></summary>' +
        p(a.about_en) + block('How it builds others up', p(a.equips_en)) + '<div class="g-two">' + block('Healthy', p(a.healthy_en)) + block('Unhealthy', p(a.unhealthy_en)) + '</div>' +
        '<div class="g-two">' + block('Strengths', G.list(a.strengths_en)) + block('Watch out for', G.list(a.watch_en)) + '</div>' +
        block('Who you need beside you', p(a.needs_en)) + block('Ways to grow', G.list(a.grow_en)) + block('How Jesus showed it', p(a.jesus_en)) +
        '<p class="g-hint">' + esc((a.refs || []).join(' · ')) + '</p></details>';
    }).join('');
    return '<div class="g-card g-result"><p class="eyebrow">Ephesians 4:11–13</p><h2>How you build others up</h2><p class="lead">Jesus gave five kinds of people to his church so the whole body grows up. Here is how they show up in you.</p>' +
      '<div class="g-bars">' + bars + '</div><div class="g-strs">' + two + '</div></div>';
  }

  if (st.result && !(location.hash === '#again')) show(); else intro();
})();
