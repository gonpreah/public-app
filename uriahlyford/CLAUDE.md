# uriahlyford.com (uriahlyford/) — Uriah's personal site

A separate site from GonPreah, in this folder of the repo: its own Netlify site (base directory `uriahlyford`,
publish `public`, no build on Netlify), plain static pages + `public/site.css`, no framework. Started Dec 2026 (Uriah: "begin website build for uriahlyford.com").
GonPreah's rules (no YWAM on screen, Khmer) don't apply here: it's English and says YWAM.

## Identity · Purpose · Skills (Dec 3 2026 — what the site is FOR now)
Uriah: "The goal of the site is not to promote me necessarily or get money. It's really a place to help people grow …
a good father helps their child to understand their identity, find their purpose, and then help them be equipped with
the skills to accomplish that purpose." So the site is three steps, in that order, each a hub with a very short teaching
(three panels: a word, an idea, references only — no Bible text quoted at length) and free web tools (pages, not an app):
- **/identity/** (Loved, Designed, Equipped) → `/identity/type/` (40 questions, 16 types), `/identity/strengths/` (GP
  Strengths, 102 pairs, Top 5), `/identity/gifts/` (five-fold, 30 questions).
- **/purpose/** (Received, Costly, For others — Uriah: "your purpose should be mixed with some pain … going to the nations,
  make disciples, serving the poor, the least, the last, leave the 99"; Romans 8:17) → `/purpose/wheel/` (the Called
  course's outer and inner wheels, 1–10, a goal for the five lowest) and `/purpose/plan/` (ten chapters of guided writing:
  before you write, where you've come from, how God made you, what breaks your heart + five minutes listening, the road
  you don't want, count the cost, five years, the end of the story, three goals, a purpose sentence; print / copy).
  **Voice**: 🎙 Speak on every box, English or ខ្មែរ, with the browser's own speech recognition (free, no API key; where
  a browser has none, a tip to use the keyboard's microphone). A paid transcription API would need a server and a key.
- **/skills/** (Faithful, Skilled, Together) → pick 1–2 spheres (★ from the identity results), up to 3 kinds of work, then
  a growth plan: **a DTS first** ("push our DTS big time … come study with us": ywamsiemreap.org, ywampoipet.org,
  ywam.org/dts), a 12-week "internship in a box" per role, and per skill free courses (Coursera, Harvard, CS50, Khan,
  BibleProject, Duolingo, YouTube / Udemy searches), books and one thing to practise, with tick boxes. The catalog is
  `CAT` in `public/grow/skills.js`; links were checked Dec 3 2026.
**Code**: `site-src/build.py` writes the home page and all eight pages (one header, nav and footer) — edit it, run
`python3 uriahlyford/site-src/build.py`, commit the output; never hand-edit those index.html files. `public/grow/`:
`core.js` (store, voice, status chips), `tests.js`, `wheel.js`, `plan.js`, `skills.js`, and `data/*.js` — copies of the
GonPreah app's personality.js, gpstrengths.js, apest.js, deeper-types.js, deeper-strengths.js, spheres.js (fix content in
both). **Everything a person answers stays on their device** (localStorage `ul.grow`); nothing is sent anywhere, no
account — the pages say so; keep it true. English and Khmer (below).
**Tone** (Uriah, same day: "I don't like making the website sound braggadocious at all … everything I've ever done, I did
it with a team. I did it with Jesus. I did it with good leaders. I was never the only founder"): no "I founded", no
"founder", no follower counts, no impact numbers; "helped start, with a team"; "we've each been around missions for about
twenty years" (never "between us"). The facts strip, the Stories section and the impact numbers are OUT of the home page
(in git history); "Founded" is now "Where we serve". Still there: who we are (a family, missionaries), our story, the
three teachings. **Then balanced, Dec 4** (Uriah: "Don't go too far away from who I am, balance the two"): the hero
says "I'm Uriah" with his photo, the profile says he led the team that pioneered Poipet and that around two million
Cambodians follow along (his number), Naomi's two lines are back, the three people stories are back (no numbers), and
the three ministries are under "Founded" again with their years (Uriah: "Leave the founded thing I guess it's ok"). Say who he is plainly, always with the team; still no "I founded" and
no numbers strip. The test holds this on the home page. The no-asks rule below stands, except the DTS invitation on
/skills/, which he asked for.

**Motion dialled back** (Dec 4, Uriah: "dial back the effects as it limits readability"): text never moves or fades now.
Only cards, photos and story entries fade up 18px (.45s, no 3D, no rotation); photos drift 14px; the hero photo slides
24px; no heading drift, no hero text fade, no mouse tilt. The progress bar, count-ups and the story line stay. Keep it
this quiet: the "made stronger" note below is history.

**Friendly home** (Dec 4, Uriah: "look at aliabdaal.com to get the similar layout and vibe but true to me and who I am and
my family as well"): that site blocks automated browsers, so this was built from memory of its shape, not a copy — a warm
first-person hello ("Hey friend 👋 I'm Uriah."), the FAMILY photo up front in a soft blob with Uriah speaking as a small
round photo, chips for what's here, the three steps as soft colour cards (`.tint-blue/gold/green/pink`), an "Explore" grid
of eight tiles, the teachings, "Hi, we're the Lyfords", the stories, and four story posts as cards. Same brand tokens and
fonts; no email sign-up box (no asks). The "What am I made for?" wording is his.

## Khmer (Dec 4 2026, Uriah: "Add Khmer toggle and in the English a bit as well to champion Khmer language")
A **ខ្មែរ / English** button in the header on every page (`[data-lang-toggle]`; the phone remembers `ul.lang`). English
is the page; `public/i18n.js` swaps in Khmer by exact match — whole text nodes, or the inner HTML of a small element with
inline tags — from `public/km.js`, loaded only when Khmer is chosen, and keeps watching so the tools' screens are
translated as they draw. Labels made of pieces ("★ Business & economy", "ISTJ · Steward", "Find my type →") are tried
piece by piece; counted ones use `patterns`. What people type is never touched; `data-noi18n` keeps something as written.
`public/km.js` is BUILT: `node site-src/km-build.cjs` (after build.py) opens every page and walks every tool, then finds
Khmer in `site-src/km.json` (this site's own words: **drafts by Claude, unreviewed — have a native speaker read them, the
teaching panels and the life plan's questions first**) and then in the GonPreah app's dictionaries (`../public/km.js`,
`km-app.js`: the test questions, types, strengths, wheels). `site-src/km-missing.json` lists what stays English (names,
book and course titles). After changing any wording: build.py, then km-build.cjs, then add Khmer for what km-missing shows.
The data with both languages (`*_km`, `[en, km]`) is switched once in `grow/core.js`; voice defaults to Khmer in Khmer.
Fonts: Kantumruy Pro, taller lines, no capitals or letter-spacing (`html.km`). **Not in Khmer yet**: the story page's
entries (only its header and footer), the three slide decks, type names (ISTJ · Steward stay as in the app).
**Khmer in the English site**: "សួស្តី!" beside the hello, អត្តសញ្ញាណ · គោលបំណង · ជំនាញ under the three steps, and a dark
band "គេហទំព័រនេះនិយាយភាសាខ្មែរ — This site speaks Khmer" with a button (`.kh-only-en`, hidden in Khmer).

## Earlier notes (some sections below have since changed: see above)
- **Brand**: Uriah's tokens (Paper/Ink, Cobalt points, Marigold warms; Archivo, Hanken Grotesk, one Caveat line;
  the spark), as in brand-from-the-heart/public/app.css. Light and dark follow the phone.
- **Words** in Uriah's voice (the my-writing-style skill): warm, plain, no corporate phrasing. Only facts we know;
  what we don't is an HTML `<!-- TODO -->` comment, never made up.
- **Sections**: hero, About (the Lyfords, then "Founded": YWAM Poipet, YWAM Siem Reap, Gon Preah — linked), Stories (three people, then the impact numbers on Ink), Teaching — "three teachings, free to use" (Uriah, Dec 2026: "give away my teachings"): Called + the GonPreah app +
  the slides as a PDF (`public/teachings/called-slides.pdf`, made from public/slides/called, no speaker notes), Lordship + its
  app in church mode (`?church`, no code) + `public/teachings/lordship-slides.pdf` (178 slides drawn from his "Lordship Week –
  Full Deck" Slides artifact with Playwright, speaker notes left out), Brand From the Heart + its app +
  `public/teachings/brand-from-the-heart-slides.pdf` (Uriah: "merge them into one": his Slides artifacts "Uriah's Brand — What It Is
  & Why", "Claude for content creators · 3-Day Teaching" and "SMS · Create, Don't Just Capture", 60 slides, no notes; the
  creators deck keeps its [bracket] placeholders); then the invite, Support (Give → linktr.ee/lyfordfamily, Pray → the Mailchimp email-updates archive, Come → the form), Writing (the old weebly blog), Contact; the YWAM Poipet video under Founded; Facebook, Instagram, TikTok in the footer
  (from linktr.ee/lyfordfamily — WhatsApp left off: it shows his phone number).
- **Photos** (`public/img/`): from Uriah's Google Drive (Dec 2026), resized to ≤1600px; `og.jpg` is the 1200×630 share picture.
  Stories (Srey Leak, Chanya, Tinh — his "Ding" folder) are on the page with Uriah's OK (Dec 2026); captions written
  from the photos, a TODO asks him to rewrite them. Impact numbers from his "impact_*" slides.
- **Our story** (`/story/`, Dec 2026, Uriah: "rewrite all of our blogs … a timeline … people see that Naomi and I have been
  doing missions for 20 years"): a static page BUILT by `story-src/build.py` from `story-src/entries_early.py` (2003–2014,
  2019–2022, Naomi's 2003–2018 track) and `entries_later.py` (2015–2018 blog, 2023–2026 Mailchimp). Edit the entries, run
  `python3 uriahlyford/story-src/build.py`, commit the output. Every post is REWRITTEN in Uriah's voice (never linked: no
  weebly, campaign-archive, eepurl or mailchi.mp — the test checks); photos in `public/img/story/` from those posts.
  Sources: uriahlyford.weebly.com (20 posts), the Mailchimp archive (20 campaigns; the RSS feed has the newest 10, eepurl
  blocks scripts, a browser gets the rest), his "Cambodia for Christ" emails (2006–09). Left out on purpose: the drug /
  steroid past, relapse and counselling details, the earlier marriage, donors and money asks, children's private details.
  Home: About has profiles of Uriah and Naomi, "Founded" has years, the old blog section is now a teaser for /story/.
- **Scroll motion** (`public/motion.js`, Dec 2026, Uriah: "cool 3D scrolling effects … like I've seen all over social
  media"): adds `html.motion`, then sections and cards swing up in 3D as they come in (`[data-reveal]` up/card/side, staggered
  by `--d`), the hero photo tilts in 3D with scroll (and the mouse on desktop), photos zoom inside a clipping `.zw` frame,
  the impact numbers count up, a progress bar runs along the top, and the story timeline's line draws (`--line`). Transforms
  and opacity only, one rAF loop; nothing runs with reduced motion, and without the script nothing is hidden. Anything
  above the fold is revealed even after a jump (year chips). Made stronger the same day ("make the effects stronger"):
  deeper tilts, longer travel, a blur-to-sharp reveal, more photo zoom, and big headings that drift sideways.
- **Loading safely** (Dec 2 2026, Uriah: "it's not loading" — fine in Chrome here; real iPhone Safari can't be run in
  this environment): Google Fonts no longer block the page (`media="print"` + onload swap, system fonts show first);
  motion.js bails out on any error and reveals everything on screen 1.2 s after load; the blur on reveals is gone (heavy
  on iPhones). Keep these: nothing may wait on a third party or on an effect to become visible.
- **Layout pass** (Dec 2026, Uriah: "improve the layout and appearance"): a facts strip under the hero, profiles in their own
  wide row, cover slides on all three teaching cards (equal height, buttons pinned to the bottom), the menu stays on phones
  as a row that scrolls sideways, numbers two across on phones, soft shadows. The header button says "Say hi".
- **No asks for now** (Uriah, Dec 2026: "dial back the teaching requests and financial support stuff … just be a chill dude
  … using the site to give things away. We'll make the asks later"): the Support section (Give → linktr.ee/lyfordfamily), the
  "Have me come teach" band and the invite / partner buttons are OUT (in git history before this change); don't add asks
  back until he says. The email-updates link sits in the footer.
- **Contact** is a Netlify Form (`name="contact"`, honeypot `company`, → `thanks.html`); no email address on the
  page. Turn on form notifications in Netlify to get the messages by email.
- **Tests**: `node tests/test-site.mjs` (needs playwright) — no sideways scroll on a phone, every # link has a
  target, 16px form fields, the Netlify form, no personal email. CI: `.github/workflows/site-tests.yml`.
- **Netlify**: project `uriahlyford` (id 491fb924-325f-4311-a471-6b6e30dab718), Forms on; first deployed Dec 1 2026 from
  a `git archive` of main (the netlify-mcp deploy, run inside `uriahlyford/`). The domain uriahlyford.com was bought on
  Netlify (Netlify DNS) and attached to the site by Uriah on Dec 1 2026; www and http redirect to https://uriahlyford.com.
- Deploy only when Uriah says so (the same rule as the rest of the repo).

## The girls' notes (Dec 2026)
Uriah's daughters asked to say something themselves: in "Hi, we're the Lyfords", two cards (`.profile.kid`, "in her own
words") — Abi (7, first grade) and Cc (6, kindergarten) — and "Hello to everyone, from Abi and Cc!". Their words as
Uriah passed them on; ages and grades only, no school name. Khmer drafts in km.json.
