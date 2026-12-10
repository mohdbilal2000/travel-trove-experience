// Usage: node scripts/quote-generator/template/measure.js <quotation.html>
// Prints the height of every .sheet at print width. An A4 page is 1123px tall, so "over" must not be
// above 0: a positive number means that sheet runs onto the next page.
/* global document */
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Playwright is installed outside this repo (globally, or by the cloud environment).
// createRequire resolves it there, which a plain `import` would not.
const { chromium } = createRequire(import.meta.url)('playwright');

const file = process.argv[2];
if (!file) {
  console.error('Usage: node measure.js <quotation.html>');
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.emulateMedia({ media: 'print' });
await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
const sheets = await page.evaluate(() => [...document.querySelectorAll('.sheet')].map((s, i) => {
  const h = s.getBoundingClientRect().height;
  return { sheet: i + 1, px: Math.round(h), over: Math.round(h - 1123) || 0 };
}));
console.table(sheets);
await browser.close();
