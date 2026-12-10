// Usage: node scripts/quote-generator/template/render.js <quotation.html> <output.pdf>
// Writes the quotation as an A4 PDF with backgrounds and no printer margins. Run measure.js first.
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Playwright is installed outside this repo (globally, or by the cloud environment).
// createRequire resolves it there, which a plain `import` would not.
const { chromium } = createRequire(import.meta.url)('playwright');

const [file, out] = process.argv.slice(2);
if (!file || !out) {
  console.error('Usage: node render.js <quotation.html> <output.pdf>');
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
await page.pdf({ path: path.resolve(out), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
console.log(`Wrote ${path.resolve(out)}`);
