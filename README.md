# Portfolio — Pavan Praneeth Katakam

Static site (HTML + CSS + vanilla JS, GSAP + Lenis from CDN). AMOLED "Checkpoint" theme.
Live: https://pavan-praneeth-portfolio.onrender.com (Render static site, auto-deploys on push to `main`).

## Editing content
1. Edit `content.json`, then copy it into the `const CONTENT = {...}` block at the top of `main.js` (they must match).
2. Structural HTML changes go in `index.template.html`, not `index.html`.
3. Rebuild the pre-rendered `index.html` (crawler / no-JS friendly):
   `python3 -m http.server 8811` in this folder, then `node scripts/prerender.js` (needs `playwright` + Chrome).
4. Commit and push.

Other files: `DESIGN.md` (design spec), `resume.pdf` (public copy, no phone number), `og.png` (link-preview card).
