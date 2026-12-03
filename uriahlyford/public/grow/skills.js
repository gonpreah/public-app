/* My growth plan: from how God made you (spheres), to work you might do (roles), to the skills that work needs, to free
   ways to learn each one. Training with YWAM (a DTS) comes first. Links are to free courses and to searches, so they
   keep working. Saved on the phone as Grow "growth" = { spheres, roles, done: {key: 1} }. */
(function () {
  var G = Grow, esc = G.esc, root = document.getElementById('tool'); if (!root) return;
  function yt(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }
  function cs(q) { return 'https://www.coursera.org/search?query=' + encodeURIComponent(q); }
  function ud(q) { return 'https://www.udemy.com/courses/search/?price=price-free&q=' + encodeURIComponent(q); }

  /* per skill: c = free things to learn from [title, url, what it is]; b = books; p = how to practise this month */
  var CAT = {
    teach: { c: [['Learning How to Learn', 'https://www.coursera.org/learn/learning-how-to-learn', 'Coursera · free to audit'], ['Khan Academy', 'https://www.khanacademy.org/', 'See how great lessons are built'], ['Teaching courses', cs('teaching'), 'Coursera search']], b: ['The Seven Laws of the Learner', 'Make It Stick'], p: 'Teach one 20-minute lesson to three people, then ask them what they remember.' },
    speak: { c: [['Introduction to Public Speaking', 'https://www.coursera.org/learn/public-speaking', 'Coursera · free to audit'], ['Toastmasters', 'https://www.toastmasters.org/', 'A club to practise in'], ['How to give a talk', yt('how to give a great talk'), 'YouTube']], b: ['Talk Like TED', 'Communicating for a Change'], p: 'Give a 5-minute talk, film it on your phone, and watch it once.' },
    listen: { c: [['Psychological First Aid', 'https://www.coursera.org/learn/psychological-first-aid', 'Johns Hopkins · Coursera'], ['Active listening', yt('active listening skills'), 'YouTube']], b: ['The Coaching Habit', 'Boundaries'], p: 'Ask one person "How are you, really?" and listen for 20 minutes without giving advice.' },
    lead: { c: [['Leadership courses', cs('leadership'), 'Coursera search'], ['Harvard free courses', 'https://pll.harvard.edu/catalog/free', 'Look under Business and Leadership'], ['Global Leadership Network talks', yt('global leadership summit talk'), 'YouTube']], b: ['Spiritual Leadership (Sanders)', 'The Making of a Leader (Clinton)', 'Leaders Eat Last'], p: 'Lead one small thing end to end: a clean-up, a prayer night, an outreach.' },
    organize: { c: [['Google Project Management', 'https://www.coursera.org/professional-certificates/google-project-management', 'Coursera · financial aid available'], ['Getting things done basics', yt('getting things done explained'), 'YouTube']], b: ['Getting Things Done', 'The Checklist Manifesto'], p: 'Plan a real event with a checklist, a budget and a date.' },
    english: { c: [['Duolingo', 'https://www.duolingo.com/', '15 minutes a day'], ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish', 'Free lessons at every level'], ['English for Career Development', 'https://www.coursera.org/learn/careerdevelopment', 'Coursera · free']], b: ['A Bible in easy English, read out loud'], p: 'Speak English for 30 minutes with a friend, three times a week.' },
    write: { c: [['Writing in the Sciences', 'https://www.coursera.org/learn/sciwrite', 'Stanford · clear writing for everyone'], ['Writing courses', cs('writing'), 'Coursera search']], b: ['On Writing Well', 'Bird by Bird'], p: 'Write 300 words a day for 30 days. Post one.' },
    design: { c: [['Canva Design School', 'https://www.canva.com/design-school/', 'Free, short lessons'], ['Graphic Design Specialization', 'https://www.coursera.org/specializations/graphic-design', 'CalArts · Coursera'], ['Design basics', yt('graphic design basics for beginners'), 'YouTube']], b: ['The Non-Designer\'s Design Book'], p: 'Redesign one real poster for your church or school.' },
    video: { c: [['YouTube Creators', 'https://www.youtube.com/creators/', 'How to make and grow'], ['Edit on your phone', yt('capcut tutorial for beginners'), 'YouTube'], ['Brand From the Heart', '/#teaching', 'Our free teaching on this site']], b: ['Storyworthy', 'Show Your Work'], p: 'Make one 30-second video a day for two weeks.' },
    code: { c: [['CS50', 'https://cs50.harvard.edu/x/', 'Harvard\'s intro to computer science, free'], ['freeCodeCamp', 'https://www.freecodecamp.org/', 'Learn by building'], ['CS50 Python', 'https://cs50.harvard.edu/python/', 'Harvard, free']], b: ['Automate the Boring Stuff with Python (free online)'], p: 'Build one small tool somebody near you really needs.' },
    data: { c: [['Google Data Analytics', 'https://www.coursera.org/professional-certificates/google-data-analytics', 'Coursera · financial aid available'], ['Khan Academy statistics', 'https://www.khanacademy.org/math/statistics-probability', 'Free'], ['Spreadsheets', yt('google sheets full course'), 'YouTube']], b: ['How to Lie with Statistics'], p: 'Put one real thing in a spreadsheet for a month: attendance, money, habits.' },
    money: { c: [['Khan Academy personal finance', 'https://www.khanacademy.org/college-careers-more/personal-finance', 'Free'], ['Financial Markets', 'https://www.coursera.org/learn/financial-markets-global', 'Yale · Coursera'], ['Bookkeeping basics', yt('bookkeeping basics for beginners'), 'YouTube']], b: ['The Treasure Principle', 'The Total Money Makeover'], p: 'Write down every riel you spend for 30 days. Give first, save second.' },
    sell: { c: [['HubSpot Academy', 'https://academy.hubspot.com/', 'Free marketing and sales courses'], ['Google Digital Marketing', 'https://skillshop.withgoogle.com/', 'Google Skillshop, free'], ['Marketing courses', cs('marketing'), 'Coursera search']], b: ['Building a StoryBrand', 'To Sell Is Human'], p: 'Sell one real thing, honestly, to ten people. Count the yeses.' },
    care: { c: [['First aid', yt('basic first aid training'), 'YouTube'], ['Psychological First Aid', 'https://www.coursera.org/learn/psychological-first-aid', 'Johns Hopkins · Coursera'], ['Health courses', cs('community health'), 'Coursera search']], b: ['Where There Is No Doctor (free online)', 'When Helping Hurts'], p: 'Visit someone sick or lonely every week for a month.' },
    science: { c: [['Khan Academy science', 'https://www.khanacademy.org/science', 'Free'], ['MIT OpenCourseWare', 'https://ocw.mit.edu/', 'Real MIT classes, free'], ['Crash Course', 'https://www.youtube.com/@crashcourse', 'YouTube']], b: ['The Language of God'], p: 'Run one small experiment and write down what happened.' },
    build: { c: [['Construction basics', yt('construction basics for beginners'), 'YouTube'], ['MIT OpenCourseWare', 'https://ocw.mit.edu/', 'Engineering and architecture'], ['Engineering courses', cs('engineering'), 'Coursera search']], b: ['The Way Things Work'], p: 'Build or repair one real thing with someone who knows how.' },
    music: { c: [['Music theory', 'https://www.coursera.org/learn/edinburgh-music-theory', 'Edinburgh · Coursera'], ['Worship leading', yt('how to lead worship'), 'YouTube'], ['Learn an instrument', yt('guitar lessons for beginners'), 'YouTube']], b: ['Worship Matters'], p: 'Practise 20 minutes a day. Play for people once a month.' },
    sport: { c: [['Coaching courses', cs('sports coaching'), 'Coursera search'], ['Coach kids well', yt('how to coach youth sports'), 'YouTube']], b: ['InSideOut Coaching', 'Wooden on Leadership'], p: 'Start a weekly game for kids in your neighbourhood.' },
    law: { c: [['Justice', 'https://pll.harvard.edu/course/justice', 'Harvard, free'], ['Law courses', cs('law'), 'Coursera search'], ['Human rights', cs('human rights'), 'Coursera search']], b: ['Generous Justice', 'Just Mercy'], p: 'Learn one law that protects the poor where you live, and explain it to five people.' },
    research: { c: [['Learning How to Learn', 'https://www.coursera.org/learn/learning-how-to-learn', 'Coursera · free to audit'], ['Research methods', cs('research methods'), 'Coursera search'], ['Harvard free courses', 'https://pll.harvard.edu/catalog/free', 'Pick one that scares you a little']], b: ['How to Read a Book'], p: 'Pick one question. Read three good sources. Write one page.' },
    bible: { c: [['BibleProject', 'https://bibleproject.com/', 'Videos and free classes on every book'], ['A Discipleship Training School', 'https://ywam.org/dts', 'YWAM · the best five months we know'], ['Read it together', 'https://www.bible.com/', 'YouVersion · reading plans']], b: ['How to Read the Bible for All Its Worth', 'Knowing God'], p: 'Read one Gospel this month. Write down one thing a day.' },
    pray: { c: [['Prayer practices', 'https://www.practicingtheway.org/', 'Practicing the Way, free'], ['24-7 Prayer course', 'https://prayercourse.org/', 'Free, eight sessions']], b: ['Celebration of Discipline', 'Is That Really You, God? (Cunningham)'], p: 'Same time, same place, 15 minutes with God, every day for 30 days.' },
    languages: { c: [['Duolingo', 'https://www.duolingo.com/', '15 minutes a day'], ['Language Transfer', 'https://www.languagetransfer.org/', 'Free audio courses'], ['How to learn any language', yt('how to learn any language'), 'YouTube']], b: ['Fluent Forever'], p: 'Find one native speaker. Talk 30 minutes, twice a week. Make mistakes.' },
    tech: { c: [['Google IT Support', 'https://www.coursera.org/professional-certificates/google-it-support', 'Coursera · financial aid available'], ['CS50', 'https://cs50.harvard.edu/x/', 'Harvard, free'], ['Typing', 'https://www.typing.com/', 'Free, and worth it']], b: ['Digital Minimalism'], p: 'Fix the tech for one church, school or small business near you.' },
    farm: { c: [['Farming God\'s Way', 'https://www.farming-gods-way.org/', 'Free training materials'], ['Sustainable farming', cs('agriculture'), 'Coursera search'], ['Small-plot growing', yt('small scale vegetable farming'), 'YouTube']], b: ['The One-Straw Revolution'], p: 'Grow one bed of vegetables from seed to plate.' },
    manage: { c: [['Managing people', cs('management'), 'Coursera search'], ['Harvard free courses', 'https://pll.harvard.edu/catalog/free', 'Look under Business'], ['Running a good meeting', yt('how to run a good meeting'), 'YouTube']], b: ['The 5 Dysfunctions of a Team', 'The Effective Executive'], p: 'Run one team meeting with an agenda, decisions and names beside each one.' },
    create: { c: [['Creative thinking', cs('creativity'), 'Coursera search'], ['Design thinking', yt('design thinking explained'), 'YouTube']], b: ['Steal Like an Artist', 'The War of Art'], p: 'Make one small thing every day for 30 days and show it.' },
    team: { c: [['Teamwork skills', 'https://www.coursera.org/learn/teamwork-skills-effective-communication', 'Coursera · free to audit'], ['Hard conversations', yt('crucial conversations summary'), 'YouTube']], b: ['Crucial Conversations', 'Life Together (Bonhoeffer)'], p: 'Join a team and serve for three months without leading it.' },
    kids: { c: [['Child development', cs('child development'), 'Coursera search'], ['Teaching kids', yt('how to teach children sunday school'), 'YouTube']], b: ['The Whole-Brain Child'], p: 'Help in a kids\' class every week for a term.' },
    social: { c: [['YouTube Creators', 'https://www.youtube.com/creators/', 'Free'], ['Social media marketing', 'https://academy.hubspot.com/', 'HubSpot Academy, free'], ['Brand From the Heart', '/#teaching', 'Our free teaching on this site']], b: ['Show Your Work', 'Building a StoryBrand'], p: 'Post something useful three times a week for a month. Answer every comment.' },
    cook: { c: [['Cooking basics', yt('basic cooking skills'), 'YouTube'], ['Food safety', yt('food safety basics'), 'YouTube']], b: ['Salt, Fat, Acid, Heat'], p: 'Cook for ten people. Then do it again, better.' }
  };

  window.GROW_CAT = CAT;
  var st = G.get('growth') || {}; st.spheres = st.spheres || []; st.roles = st.roles || []; st.done = st.done || {};
  var view = st.roles.length ? 'plan' : 'spheres';
  function keep() { G.set('growth', st); }
  function has(a, x) { return a.indexOf(x) >= 0; }
  function toggle(a, x, max) { var i = a.indexOf(x); if (i >= 0) a.splice(i, 1); else { if (a.length >= max) a.shift(); a.push(x); } }
  function check(key, label) { return '<label class="s-check"><input type="checkbox" data-tick="' + esc(key) + '"' + (st.done[key] ? ' checked' : '') + '><span>' + label + '</span></label>'; }
  function link(c) { var out = c[1].charAt(0) !== '/'; return '<a href="' + esc(c[1]) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + esc(c[0]) + (out ? ' ↗' : '') + '</a>' + (c[2] ? '<small>' + esc(c[2]) + '</small>' : ''); }

  function spheresView() {
    var votes = G.sphereVotes(), starred = votes.slice(0, 3).map(function (v) { return v.id; });
    var order = votes.map(function (v) { return v.id; }); Object.keys(G.SPHERES).forEach(function (k) { if (!has(order, k)) order.push(k); });
    return '<div class="g-card"><p class="eyebrow">Step 1 of 3</p><h2>Where do you want to serve?</h2><p class="lead">Every part of society needs people who know whose they are. Pick one or two.</p>' +
      (starred.length ? '<p class="g-hint">★ = where your type, strengths and gifts may fit best. A hint, not a rule.</p>' : '<p class="g-hint">Do the <a href="/identity/">identity tools</a> first and we\'ll star the ones that may fit you. Or just pick.</p>') +
      '<div class="s-pick">' + order.map(function (k) { return '<button type="button" class="s-opt' + (has(st.spheres, k) ? ' on' : '') + '" data-sphere="' + k + '"><b>' + (has(starred, k) ? '★ ' : '') + esc(G.SPHERES[k][0]) + '</b><span>' + esc(G.SPHERES[k][1]) + '</span></button>'; }).join('') + '</div>' +
      '<div class="row g-nav"><button class="btn primary" data-go="roles"' + (st.spheres.length ? '' : ' disabled') + '>Next: the work →</button></div></div>';
  }
  function rolesView() {
    return '<div class="g-card"><p class="eyebrow">Step 2 of 3</p><h2>What might you do there?</h2><p class="lead">Pick up to three that pull at you. You\'re not signing a contract: you\'re choosing what to learn next.</p>' +
      st.spheres.map(function (s) {
        return '<h3 class="s-h">' + esc(G.SPHERES[s][0]) + '</h3><div class="s-pick">' + (GP_SPHERE_ROLES[s] || []).map(function (r) {
          return '<button type="button" class="s-opt' + (has(st.roles, r.id) ? ' on' : '') + '" data-role="' + r.id + '"><b>' + esc(r.t[0]) + '</b><span>' + esc(r.d[0]) + '</span></button>'; }).join('') + '</div>';
      }).join('') +
      '<div class="row g-nav"><button class="btn ghost" data-go="spheres">← Back</button><button class="btn primary" data-go="plan"' + (st.roles.length ? '' : ' disabled') + '>Make my growth plan →</button></div></div>';
  }
  function skillsOf() {
    var n = {}, order = [];
    st.roles.forEach(function (id) { var r = gpRoleById(id); if (r) r.sk.forEach(function (s) { if (!n[s]) { n[s] = 0; order.push(s); } n[s]++; }); });
    return order.sort(function (a, b) { return n[b] - n[a]; }).slice(0, 6);
  }
  function planView() {
    var roles = st.roles.map(gpRoleById).filter(Boolean), skills = skillsOf();
    var all = [], doneN = 0;
    function ck(key, label) { all.push(key); if (st.done[key]) doneN++; return check(key, label); }
    var dts = '<section class="s-dts"><p class="eyebrow">Start here</p><h3>Do a Discipleship Training School</h3><p>Before a skill, a foundation. A DTS is about five months: three of teaching and living in community, then two of outreach. You get to know God, find out who you are, and go somewhere that needs you. Naomi and I both did ours in 2003 and it set the direction of our whole lives. If you can only do one thing on this page, do this.</p>' +
      '<div class="row"><a class="btn primary" href="https://ywamsiemreap.org" target="_blank" rel="noopener">Study with us in Siem Reap ↗</a><a class="btn ghost" href="https://ywampoipet.org" target="_blank" rel="noopener">YWAM Poipet ↗</a><a class="btn ghost" href="https://ywam.org/dts" target="_blank" rel="noopener">A DTS anywhere in the world ↗</a></div>' +
      ck('dts', 'I\'ve looked at the dates and talked to someone about it') + '</section>';
    var roleHtml = roles.map(function (r) {
      return '<section class="s-role"><h3>' + esc(r.t[0]) + '</h3><p>' + esc(r.d[0]) + '</p><p class="g-hint"><b>How to start:</b> ' + esc(r.go[0]) + '</p>' +
        '<details class="g-str"><summary>An internship in a box · 12 weeks</summary><div class="s-box">' +
        ck(r.id + ':w1', '<b>Weeks 1–2 · Find a guide.</b> Find someone already doing this. Ask: How did you start? What do you wish you\'d known? What\'s hard? What should I learn first? Can I watch you work for a day?') +
        ck(r.id + ':w2', '<b>Weeks 3–6 · Learn.</b> Take one course from the skills below. Five hours a week, same time every week.') +
        ck(r.id + ':w3', '<b>Weeks 7–10 · Serve.</b> Give four hours a week, for free, to someone doing this work. Do the boring jobs well.') +
        ck(r.id + ':w4', '<b>Weeks 11–12 · Show.</b> Make one thing that shows what you learned, and ask your guide for honest feedback.') +
        '</div></details></section>';
    }).join('');
    var skillHtml = skills.map(function (s) {
      var c = CAT[s], name = (window.GP_SKILLS && GP_SKILLS[s] ? GP_SKILLS[s][0] : s); if (!c) return '';
      return '<section class="s-skill"><h3>' + esc(name) + '</h3><ul class="s-links">' + c.c.map(function (x) { return '<li>' + link(x) + '</li>'; }).join('') +
        '<li><a href="' + esc(ud(name)) + '" target="_blank" rel="noopener">Free Udemy courses ↗</a><small>search</small></li></ul>' +
        '<p class="g-hint"><b>Read:</b> ' + c.b.map(esc).join(' · ') + '</p>' + ck('sk:' + s, '<b>This month:</b> ' + esc(c.p)) + '</section>';
    }).join('');
    var always = '<section class="s-skill"><h3>Whatever you do: these three</h3>' +
      ck('al:word', '<b>The Word.</b> <a href="https://bibleproject.com/" target="_blank" rel="noopener">BibleProject ↗</a> and a reading plan. Skill without roots falls over.') +
      ck('al:lang', '<b>A language.</b> English or Khmer or the language of the people you\'re called to: <a href="https://www.duolingo.com/" target="_blank" rel="noopener">Duolingo ↗</a> every day, and a real person twice a week.') +
      ck('al:mentor', '<b>A mentor.</b> One person ahead of you who will tell you the truth. Ask them this week.') + '</section>';
    var html = '<div class="g-card s-plan"><p class="eyebrow">My growth plan · ' + roles.map(function (r) { return esc(r.t[0]); }).join(' · ') + '</p><h2>Here\'s where to start</h2>' +
      '<p class="lead">Purpose without skill stays a dream. Pick one thing, start this week, and tick it off as you go.</p><p class="s-count"><b>' + '%D%' + '</b> of ' + '%N%' + ' done</p>' +
      dts + '<h3 class="s-h">The work</h3>' + roleHtml + '<h3 class="s-h">The skills it takes</h3><div class="s-skills">' + skillHtml + always + '</div>' +
      '<p class="g-hint">More free learning: <a href="https://pll.harvard.edu/catalog/free" target="_blank" rel="noopener">Harvard\'s free courses ↗</a> · <a href="https://www.coursera.org/" target="_blank" rel="noopener">Coursera ↗</a> (most courses are free to audit, and financial aid is one form away) · <a href="https://www.khanacademy.org/" target="_blank" rel="noopener">Khan Academy ↗</a> · <a href="https://ocw.mit.edu/" target="_blank" rel="noopener">MIT OpenCourseWare ↗</a></p>' +
      '<div class="row g-nav no-print"><button class="btn ghost" data-go="roles">← Change my choices</button><button class="btn primary" data-go="print">Print or save as PDF</button></div></div>';
    return html.replace('%D%', doneN).replace('%N%', all.length);
  }
  function draw() { root.innerHTML = view === 'plan' ? planView() : view === 'roles' ? rolesView() : spheresView(); G.paintStatus(); }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var go = b.getAttribute('data-go');
    if (b.hasAttribute('data-sphere')) { toggle(st.spheres, b.getAttribute('data-sphere'), 2); st.roles = st.roles.filter(function (id) { return st.spheres.some(function (s) { return (GP_SPHERE_ROLES[s] || []).some(function (r) { return r.id === id; }); }); }); keep(); var y = window.scrollY; draw(); window.scrollTo(0, y); }
    else if (b.hasAttribute('data-role')) { toggle(st.roles, b.getAttribute('data-role'), 3); keep(); var y2 = window.scrollY; draw(); window.scrollTo(0, y2); }
    else if (go === 'print') window.print();
    else if (go) { view = go; draw(); G.top(); }
  });
  root.addEventListener('change', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-tick'); if (!k || e.target.type !== 'checkbox') return;
    if (e.target.checked) st.done[k] = 1; else delete st.done[k]; keep();
    var c = root.querySelector('.s-count b'); if (c) c.textContent = root.querySelectorAll('input[data-tick]:checked').length;
  });
  draw();
})();
