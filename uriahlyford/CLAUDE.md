# uriahlyford.com (uriahlyford/) — Uriah's personal site

A separate site from GonPreah, in this folder of the repo: its own Netlify site (base directory `uriahlyford`,
publish `public`, no build), a plain static page — `public/index.html` + `public/site.css`, no framework, no JS
beyond the footer year. Started Dec 2026 (Uriah: "begin website build for uriahlyford.com").
GonPreah's rules (no YWAM on screen, Khmer) don't apply here: it's English and says YWAM.

- **Brand**: Uriah's tokens (Paper/Ink, Cobalt points, Marigold warms; Archivo, Hanken Grotesk, one Caveat line;
  the spark), as in brand-from-the-heart/public/app.css. Light and dark follow the phone.
- **Words** in Uriah's voice (the my-writing-style skill): warm, plain, no corporate phrasing. Only facts we know;
  what we don't is an HTML `<!-- TODO -->` comment, never made up.
- **Sections**: hero, About (the Lyfords, then "Founded": YWAM Poipet, YWAM Siem Reap, Gon Preah — linked), Teaching (Called, Lordship, invite), Tools (GonPreah, Lordship, Brand From
  the Heart), Support (give / pray / come), Writing (the old weebly blog), Contact.
- **Photos** (`public/img/`): from Uriah's Google Drive (Dec 2026), resized to ≤1600px; `og.jpg` is the 1200×630 share picture.
  Only Uriah, his family, the campuses and public events: no student stories without asking.
- **Contact** is a Netlify Form (`name="contact"`, honeypot `company`, → `thanks.html`); no email address on the
  page. Turn on form notifications in Netlify to get the messages by email.
- **Tests**: `node tests/test-site.mjs` (needs playwright) — no sideways scroll on a phone, every # link has a
  target, 16px form fields, the Netlify form, no personal email. CI: `.github/workflows/site-tests.yml`.
- Deploy only when Uriah says so (the same rule as the rest of the repo).
