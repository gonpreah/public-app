/* My life plan: guided writing in ten short chapters, spoken or typed. In our own words; the shape borrows from
   writing-your-future exercises, life-planning ("begin at the end") and the hero's journey, but the centre is different:
   not "what do I want?" but "Father, what did you make me for, and what will it cost?"
   Saved on the phone as Grow "plan" = { a: {fieldId: text}, step, done }. */
(function () {
  var G = Grow, esc = G.esc, root = document.getElementById('tool'); if (!root) return;

  var STEPS = [
    { id: 'start', t: 'Before you write', ref: 'Proverbs 16:9', intro: 'This is not a plan to get rich or famous. Anyone can write that plan, and it never satisfies. This is you sitting with your Father and asking what he made you for.',
      body: '<ul class="g-list"><li>Find 30 quiet minutes. You can stop anytime: your words are saved on this phone.</li><li>Speak your answers or type them, in English or Khmer. Don\'t polish. Just be honest.</li><li>Pray first. Something simple: "Father, show me who I am to you and what you want to do with my life."</li></ul>', f: [] },
    { id: 'past', t: 'Where you\'ve come from', ref: 'Genesis 50:20', intro: 'Every good story starts before the adventure. God wastes nothing, not even the hard chapters.',
      f: [['past_best', 'What was one of the best seasons of your life so far? What made it good?', 'Who was there? What were you doing?'],
          ['past_hard', 'What was the hardest season? What did it teach you?', 'You don\'t have to write everything. Write what you learned.'],
          ['past_people', 'Who has shaped you most, for good? What did they give you?', 'A parent, a teacher, a pastor, a friend…']] },
    { id: 'made', t: 'How God made you', ref: 'Psalm 139:13–14; Ephesians 2:10', intro: 'He made you on purpose, and he equipped you for the good works he prepared. Look at what you already know about yourself.', showProfile: true,
      f: [['made_alive', 'When have you felt "I was made for this"? Tell the story.', 'A moment you lost track of time, or someone was really helped.'],
          ['made_thanks', 'What do people keep thanking you for, or asking you to help with?', '']] },
    { id: 'call', t: 'What breaks your heart', ref: 'Matthew 9:36; Luke 15:4', intro: 'Jesus saw the crowds and was moved. He left the ninety-nine for the one. A calling usually starts with a burden: something that isn\'t right and you can\'t stop seeing it.',
      f: [['call_problem', 'What in the world makes you sad or angry enough to do something?', 'Kids with no school? Lonely old people? Lies online? Families breaking?'],
          ['call_people', 'Who are the people you can\'t stop thinking about? The least, the last, the lost.', 'A village, a people group, students, the poor, a nation…'],
          ['call_listen', 'Now stop. Sit quietly for five minutes and ask: "Father, where do you want me?" Then write what you sense.', 'A picture, a verse, a place, a person. Even if it\'s faint, write it down.']] },
    { id: 'avoid', t: 'The road you don\'t want', ref: 'Proverbs 14:12', intro: 'Sometimes we find the right road by looking honestly at the wrong one.',
      f: [['avoid_drift', 'If you keep your worst habits for ten more years, where do you end up?', 'Be specific. Who gets hurt?'],
          ['avoid_regret', 'What would you most regret never having done?', '']] },
    { id: 'cost', t: 'Count the cost', ref: 'Romans 8:17; Luke 9:23', intro: 'We are children and heirs, "if indeed we suffer with him." A purpose with no pain in it is probably just a wish. The question isn\'t only what you want, but what you\'re willing to carry.',
      f: [['cost_laydown', 'What might God be asking you to lay down?', 'A comfort, a plan, a relationship, a reputation, a salary…'],
          ['cost_suffer', 'What are you willing to go through for the people and the problem you wrote about?', 'Leaving home? Learning a language? Being unknown? Staying when it\'s hard?'],
          ['cost_fear', 'What are you most afraid of? Tell God about it here.', '']] },
    { id: 'five', t: 'Five years from now', ref: 'Habakkuk 2:2', intro: 'Write the vision and make it plain. If you walk with God for five years, what could be true?',
      f: [['five_god', 'You and God, and you and your family: what does it look like?', ''],
          ['five_work', 'Your work or ministry: where are you, who are you serving, what are you building?', ''],
          ['five_life', 'Your body, your money and generosity, your friendships, your rest: what\'s healthy?', '']] },
    { id: 'end', t: 'The end of the story', ref: 'Matthew 25:21; 2 Timothy 4:7', intro: 'Imagine you are eighty, and the people you love are in the room. Begin with that day in mind.',
      f: [['end_family', 'What do you hope your family says about you?', ''],
          ['end_served', 'What do you hope the people you served say?', ''],
          ['end_jesus', 'What do you hope Jesus says?', '']] },
    { id: 'year', t: 'This year', ref: 'Luke 16:10', intro: 'Big vision, small steps. Faithful in little. Three goals are plenty.', goals: true, f: [] },
    { id: 'purpose', t: 'My purpose, in a sentence', ref: 'Ephesians 2:10', intro: 'Now pull it together. It doesn\'t have to be perfect. You can rewrite it every year.',
      f: [['p_made', 'God made me…', 'e.g. a teacher who sees the best in people'], ['p_for', 'to help…', 'e.g. young Cambodians who feel like they don\'t matter'],
          ['p_by', 'by…', 'e.g. teaching, mentoring and building schools'], ['p_cost', 'even when it costs me…', 'e.g. comfort, money, and being close to home']], short: true }
  ];
  window.GROW_PLAN_STEPS = STEPS;

  var st = G.get('plan') || { a: {}, step: 0 }; st.a = st.a || {}; st.goals = st.goals || [{}, {}, {}];
  function keep() { G.set('plan', st); }

  function profileBox() {
    var p = G.profile(), bits = [];
    if (p.type && window.GP_PTYPES) bits.push('<span class="g-chip">' + p.type + ' · ' + esc(GP_PTYPES[p.type].name) + '</span>');
    if (window.gpGSById) p.top5.forEach(function (id) { bits.push('<span class="g-chip">' + esc(gpGSById(id).name) + '</span>'); });
    if (window.GP_APEST) p.gifts.forEach(function (g) { var a = GP_APEST.filter(function (x) { return x.id === g; })[0]; if (a) bits.push('<span class="g-chip">' + a.icon + ' ' + esc(a.name_en) + '</span>'); });
    return bits.length ? '<div class="g-block"><h4>What you\'ve found so far</h4><p class="g-chips">' + bits.join('') + '</p></div>'
      : '<p class="g-hint">You haven\'t done the identity tools yet. You can write this anyway, or <a href="/identity/">start there</a> and come back.</p>';
  }
  function field(f, short) {
    var v = st.a[f[0]] || '';
    return '<div class="p-field"><label for="' + f[0] + '">' + esc(f[1]) + '</label>' + (f[2] ? '<p class="g-hint">' + esc(f[2]) + '</p>' : '') +
      (short ? '<input type="text" id="' + f[0] + '" data-f="' + f[0] + '" value="' + esc(v) + '">' : '<textarea id="' + f[0] + '" data-f="' + f[0] + '" rows="5">' + esc(v) + '</textarea>' + G.voiceButtons(f[0])) + '</div>';
  }
  function goalsHtml() {
    return st.goals.map(function (g, i) {
      function inp(k, label, ph) { return '<label>' + label + '<input type="text" data-g="' + i + '" data-k="' + k + '" value="' + esc(g[k] || '') + '" placeholder="' + esc(ph) + '"></label>'; }
      return '<div class="p-goal"><p class="eyebrow">Goal ' + (i + 1) + '</p>' + inp('what', 'What will I do?', i === 0 ? 'e.g. Finish a DTS' : i === 1 ? 'e.g. Read the whole New Testament' : 'e.g. Save $20 a month and give the first part') +
        inp('why', 'Why does it matter?', '') + inp('step', 'My first step this week', '') + inp('who', 'Who will ask me about it?', 'A name') + '</div>';
    }).join('');
  }
  function draw() {
    var i = Math.max(0, Math.min(st.step || 0, STEPS.length)), s = STEPS[i];
    if (i >= STEPS.length) return doc();
    var dots = STEPS.map(function (x, k) { return '<button type="button" class="p-dot' + (k === i ? ' on' : k < i ? ' past' : '') + '" data-step="' + k + '" aria-label="Chapter ' + (k + 1) + ': ' + esc(x.t) + '">' + (k + 1) + '</button>'; }).join('');
    root.innerHTML = '<div class="g-card p-step"><div class="p-dots">' + dots + '</div><p class="eyebrow">Chapter ' + (i + 1) + ' of ' + STEPS.length + ' · ' + esc(s.ref) + '</p><h2>' + esc(s.t) + '</h2><p class="lead">' + esc(s.intro) + '</p>' +
      (s.body || '') + (s.showProfile ? profileBox() : '') + s.f.map(function (f) { return field(f, s.short); }).join('') + (s.goals ? goalsHtml() : '') +
      (s.id === 'purpose' ? '<div class="p-sentence" id="p-sentence"></div>' : '') +
      '<div class="row g-nav">' + (i ? '<button class="btn ghost" data-go="prev">← Back</button>' : '') + '<button class="btn primary" data-go="next">' + (i === STEPS.length - 1 ? 'See my life plan' : i === 0 ? 'I\'m ready' : 'Next chapter →') + '</button></div>' +
      '<p class="g-hint">Saved on this phone as you write. Skip anything you\'re not ready for.</p></div>';
    G.bindVoice(root); sentence();
  }
  function purposeText() { var a = st.a; if (!(a.p_made || a.p_for || a.p_by)) return ''; return 'God made me ' + (a.p_made || '…') + ' to help ' + (a.p_for || '…') + ' by ' + (a.p_by || '…') + (a.p_cost ? ', even when it costs me ' + a.p_cost : '') + '.'; }
  function sentence() { var el = document.getElementById('p-sentence'); if (el) el.innerHTML = purposeText() ? '<p class="eyebrow">Read it out loud</p><p class="p-big">' + esc(purposeText()) + '</p>' : ''; }

  function planText() {
    var out = ['MY LIFE PLAN', G.today(), ''];
    if (purposeText()) out.push('MY PURPOSE', purposeText(), '');
    STEPS.forEach(function (s) {
      var got = s.f.filter(function (f) { return (st.a[f[0]] || '').trim() && f[0].indexOf('p_') !== 0; });
      if (got.length) { out.push(s.t.toUpperCase()); got.forEach(function (f) { out.push(f[1], st.a[f[0]].trim(), ''); }); }
    });
    var gs = st.goals.filter(function (g) { return (g.what || '').trim(); });
    if (gs.length) { out.push('THIS YEAR'); gs.forEach(function (g, i) { out.push((i + 1) + '. ' + g.what + (g.why ? '\n   Why: ' + g.why : '') + (g.step ? '\n   First step: ' + g.step : '') + (g.who ? '\n   Who will ask me: ' + g.who : '')); }); }
    return out.join('\n');
  }
  function doc() {
    st.done = true; keep();
    var secs = STEPS.map(function (s) {
      var got = s.f.filter(function (f) { return (st.a[f[0]] || '').trim() && f[0].indexOf('p_') !== 0; });
      return got.length ? '<section class="d-sec"><h3>' + esc(s.t) + '</h3>' + got.map(function (f) { return '<p class="d-q">' + esc(f[1]) + '</p><p class="d-a">' + esc(st.a[f[0]].trim()).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</section>' : '';
    }).join('');
    var gs = st.goals.filter(function (g) { return (g.what || '').trim(); });
    var goals = gs.length ? '<section class="d-sec"><h3>This year</h3><ol class="d-goals">' + gs.map(function (g) { return '<li><b>' + esc(g.what) + '</b>' + (g.why ? '<span>Why: ' + esc(g.why) + '</span>' : '') + (g.step ? '<span>First step: ' + esc(g.step) + '</span>' : '') + (g.who ? '<span>Who will ask me: ' + esc(g.who) + '</span>' : '') + '</li>'; }).join('') + '</ol></section>' : '';
    var empty = !secs && !goals && !purposeText();
    root.innerHTML = '<div class="g-card d-doc"><p class="eyebrow">My life plan · ' + G.today() + '</p>' + (purposeText() ? '<p class="p-big">' + esc(purposeText()) + '</p>' : '<h2>My life plan</h2>') +
      (empty ? '<p class="lead">Nothing written yet. Go back and start with chapter one.</p>' : secs + goals) +
      '<div class="row g-nav no-print"><button class="btn ghost" data-go="edit">← Keep writing</button><button class="btn primary" data-go="print">Print or save as PDF</button><button class="btn ghost" data-go="copy">Copy the text</button><a class="btn ghost" href="/skills/">Next: build my skills</a></div>' +
      '<p class="g-hint no-print">Read it again every Sunday. Share it with someone who will ask you about it. Rewrite it once a year.</p></div>';
    G.top();
  }
  root.addEventListener('input', function (e) {
    var el = e.target, f = el.getAttribute('data-f');
    if (f) { st.a[f] = el.value; keep(); sentence(); }
    else if (el.hasAttribute('data-g')) { st.goals[Number(el.getAttribute('data-g'))][el.getAttribute('data-k')] = el.value; keep(); }
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var go = b.getAttribute('data-go');
    if (b.hasAttribute('data-step')) { G.stopVoice(); st.step = Number(b.getAttribute('data-step')); keep(); draw(); G.top(); }
    else if (go === 'next') { G.stopVoice(); st.step = (st.step || 0) + 1; keep(); draw(); G.top(); }
    else if (go === 'prev') { G.stopVoice(); st.step = Math.max(0, (st.step || 0) - 1); keep(); draw(); G.top(); }
    else if (go === 'edit') { st.step = 1; keep(); draw(); G.top(); }
    else if (go === 'print') window.print();
    else if (go === 'copy') { var txt = planText(); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { b.textContent = 'Copied ✓'; }, function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied ✓'; } catch (x) {} ta.remove(); }); }
  });
  if (st.done && location.hash !== '#write') { st.step = STEPS.length; }
  draw();
})();
