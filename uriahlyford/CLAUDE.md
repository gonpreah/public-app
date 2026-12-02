# uriahlyford.com (uriahlyford/) — Uriah's personal site

A separate site from GonPreah, in this folder of the repo: its own Netlify site (base directory `uriahlyford`,
publish `public`, no build), a plain static page — `public/index.html` + `public/site.css`, no framework, no JS
beyond the footer year. Started Dec 2026 (Uriah: "begin website build for uriahlyford.com").
GonPreah's rules (no YWAM on screen, Khmer) don't apply here: it's English and says YWAM.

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
