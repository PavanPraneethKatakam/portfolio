// Build step: bake the JS-rendered content into index.html so crawlers and
// no-JS visitors see everything. main.js clears each container and re-renders.
// Usage: serve the repo on :8811, then `node scripts/prerender.js` (needs playwright).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const IDS = ['hero-role','hero-location','hero-tagline','hero-status-text','brief-copy','stats',
  'featured-track','ledger','timeline','education-list','skills-list','contact-links','contact-meta','menu-location'];
(async () => {
  const tpl = fs.readFileSync(path.join(ROOT, 'index.template.html'), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'index.html'), tpl);           // serve the template
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route(/cdnjs|unpkg/, r => r.abort());                 // no GSAP => no animation state
  await page.goto(process.env.URL || 'http://localhost:8811/', { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const parts = await page.evaluate(ids => {
    const out = {};
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const clone = el.cloneNode(true);
      clone.querySelectorAll('[style]').forEach(n => n.removeAttribute('style'));
      out[id] = clone.innerHTML;
    });
    return out;
  }, IDS);
  await browser.close();
  let html = tpl;
  for (const id of IDS) {
    const re = new RegExp('(id="' + id + '"[^>]*>)(</(?:div|span|p)>)');
    if (!re.test(html)) throw new Error('container not empty/unique in template: ' + id);
    html = html.replace(re, (m, open, close) => open + parts[id] + close);
  }
  fs.writeFileSync(path.join(ROOT, 'index.html'), html);
  console.log('prerendered', IDS.length, 'containers');
})();
