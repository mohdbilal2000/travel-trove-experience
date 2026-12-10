#!/usr/bin/env node
// Layout scan: opens every page in the sitemap at phone, tablet and desktop widths and reports
// pages that scroll sideways, or whose <h1> is cut off, hidden under the fixed header or wider
// than the screen.
//
//   npm run build && npm run start &        (or any running copy of the site)
//   node scripts/qa/scan-layout.mjs [base-url] [WIDTHxHEIGHT ...]
//
// Defaults: http://localhost:3000 and 320x568 360x640 390x844 768x1024 1280x720.
// Needs Playwright with a Chromium browser. Exits 1 when it finds a problem.
/* global document, window, getComputedStyle -- used by code that runs inside the page */
import { createRequire } from 'node:module';

// Playwright is installed outside this repo (globally, or by the cloud environment).
// createRequire resolves it there, which a plain `import` would not.
const { chromium } = createRequire(import.meta.url)('playwright');

const args = process.argv.slice(2);
const base = (args.find((a) => a.startsWith('http')) || process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const sizeArgs = args.filter((a) => /^\d+x\d+$/.test(a));
const sizes = (sizeArgs.length ? sizeArgs : ['320x568', '360x640', '390x844', '768x1024', '1280x720']).map((s) => s.split('x').map(Number));
const SITE = 'https://www.guideindiatours.com';

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => (r.ok ? r.text() : ''), () => '');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&').replace(SITE, '') || '/');
if (!routes.length) {
  console.error(`Cannot read ${base}/sitemap.xml. Is the site running?`);
  process.exit(2);
}

/* Runs inside the page. */
const inspect = () => {
  const root = document.documentElement;
  const width = root.clientWidth;
  const found = [];
  if (root.scrollWidth > width) found.push(`scrolls sideways by ${root.scrollWidth - width}px`);
  const h1 = document.querySelector('main h1') || document.querySelector('h1');
  if (!h1) return [...found, 'no h1'];
  const box = h1.getBoundingClientRect();
  let clipper = h1.parentElement;
  while (clipper && clipper !== document.body && !['hidden', 'clip'].includes(getComputedStyle(clipper).overflowY)) clipper = clipper.parentElement;
  if (clipper && clipper !== document.body) {
    const edge = clipper.getBoundingClientRect();
    if (box.top < edge.top - 1) found.push(`h1 cut off at the top by ${Math.round(edge.top - box.top)}px`);
    if (box.bottom > edge.bottom + 1) found.push(`h1 cut off at the bottom by ${Math.round(box.bottom - edge.bottom)}px`);
  }
  const header = [...document.querySelectorAll('header, nav')].find((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position) && el.getBoundingClientRect().top <= 1);
  if (header && box.top < header.getBoundingClientRect().bottom - 1) found.push(`h1 under the header by ${Math.round(header.getBoundingClientRect().bottom - box.top)}px`);
  if (box.left < -1 || box.right > width + 1) found.push('h1 wider than the screen');
  return found;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: sizes[0][0], height: sizes[0][1] } });
let problems = 0;
for (const route of routes) {
  try {
    await page.setViewportSize({ width: sizes[0][0], height: sizes[0][1] });
    const res = await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 30000 });
    if (res.status() !== 200) { problems++; console.log(`HTTP ${res.status()}  ${route}`); continue; }
    await page.waitForTimeout(900); // entrance animations move headings for a moment after load
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(180);
      const found = await page.evaluate(inspect);
      if (found.length) { problems++; console.log(`${width}x${height}  ${route}  ${found.join('; ')}`); }
    }
  } catch (err) {
    problems++;
    console.log(`error  ${route}  ${String(err).slice(0, 100)}`);
  }
}
await browser.close();
console.log(`\nScanned ${routes.length} pages at ${sizes.map((s) => s.join('x')).join(', ')} on ${base}: ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
