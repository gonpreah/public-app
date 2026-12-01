# uriahlyford.com

Uriah Lyford's personal site: a single static page (`public/`), no build step.

- Preview: `npx serve uriahlyford/public` (or any static server).
- Test: `node uriahlyford/tests/test-site.mjs` (needs `npm install --no-save playwright`; `SHOTS=dir` saves screenshots).
- Netlify: new site, base directory `uriahlyford`; add the domain uriahlyford.com; Forms → enable form detection and an
  email notification for the "contact" form.

Still to fill in (marked `<!-- TODO -->` in index.html): the giving link, a few lines of the Lyfords' story and the year
each base started, public links for the Lordship and Brand From the Heart apps.
