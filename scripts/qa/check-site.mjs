#!/usr/bin/env node
// Site check: every page in the sitemap answers 200, every internal link and #anchor resolves,
// every page has one <h1>, a title, a description, a matching canonical and parseable JSON-LD,
// and no page shows a Google rating or review count other than the one in lib/siteConfig.ts.
//
//   npm run build && npm run start &        (or any running copy of the site)
//   node scripts/qa/check-site.mjs [base-url]        default http://localhost:3000
//
// Exits 1 when it finds a problem. Long titles and descriptions are listed as notes, not failures.
import { readFileSync } from 'node:fs';

const base = (process.argv[2] || process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://www.guideindiatours.com';

// The Google rating and review count are stated once, in lib/siteConfig.ts, and kept current by
// marketing/scripts/gbp-check.mjs. Pages may show the exact count or the count rounded down to the
// hundred ("400+"), and nothing else: a number typed into a page goes stale without anyone noticing.
const config = readFileSync(new URL('../../lib/siteConfig.ts', import.meta.url), 'utf8');
const [, ratingValue, ratingCount] = config.match(/rating:\s*\{\s*value:\s*"([^"]+)",\s*count:\s*"(\d+)"/) || [];
if (!ratingValue) { console.error('Cannot read rating.value and rating.count from lib/siteConfig.ts.'); process.exit(2); }
const allowedCounts = new Set([Number(ratingCount), Math.floor(Number(ratingCount) / 100) * 100]);

const get = async (path) => {
  const res = await fetch(base + path, { redirect: 'manual' });
  return { status: res.status, html: res.status === 200 ? await res.text() : '' };
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const toPath = (href) => (href.startsWith(SITE) ? href.slice(SITE.length) || '/' : href);

// The server may still be starting (CI runs this right after `npm run start &`): retry for a while.
let sitemap = { status: 0, html: '' };
for (let attempt = 0; attempt < 40 && sitemap.status !== 200; attempt++) {
  sitemap = await get('/sitemap.xml').catch(() => ({ status: 0, html: '' }));
  if (sitemap.status !== 200) await new Promise((r) => setTimeout(r, 1000));
}
if (sitemap.status !== 200) {
  console.error(`Cannot read ${base}/sitemap.xml (HTTP ${sitemap.status}). Is the site running?`);
  process.exit(2);
}
const routes = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toPath(decode(m[1])));

const problems = [];
const notes = [];
const pages = new Map(); // path -> { status, ids }
const linkedFrom = new Map(); // target path -> first page that links to it
const anchors = []; // [from, path, hash]

const record = (path, { status, html }) => {
  pages.set(path, { status, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) });
};

for (const path of routes) {
  const page = await get(path);
  record(path, page);
  if (page.status !== 200) { problems.push(`HTTP ${page.status}  ${path}  (listed in the sitemap)`); continue; }
  const { html } = page;

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${h1} <h1> elements  ${path}`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) problems.push(`no <title>  ${path}`);
  if (!desc) problems.push(`no meta description  ${path}`);
  if (title.length > 65) notes.push(`title is ${title.length} characters  ${path}`);
  if (desc.length > 165) notes.push(`description is ${desc.length} characters  ${path}`);

  const canonical = decode((html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '');
  if (!canonical) problems.push(`no canonical  ${path}`);
  else if (toPath(canonical).replace(/\/$/, '') !== path.replace(/\/$/, '')) problems.push(`canonical points to ${canonical}  ${path}`);

  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`JSON-LD does not parse  ${path}`); continue; }
    for (const a of m[1].matchAll(/"aggregateRating":\{[^{}]*\}/g)) {
      const value = (a[0].match(/"ratingValue":"?([0-9.]+)/) || [])[1];
      const count = (a[0].match(/"(?:reviewCount|ratingCount)":"?(\d+)/) || [])[1];
      if (value !== ratingValue || count !== ratingCount) problems.push(`structured data says ${value} from ${count} reviews, lib/siteConfig.ts says ${ratingValue} from ${ratingCount}  ${path}`);
    }
  }

  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  const wrong = new Set();
  for (const m of text.matchAll(/\b([0-5]\.[0-9])\s?(?:\/\s?5|out of 5|★)/g)) if (m[1] !== ratingValue) wrong.add(m[0]);
  for (const m of text.matchAll(/\b([0-9][0-9,]{2,})\+?\s(?:Google\s)?reviews\b/gi)) if (!allowedCounts.has(Number(m[1].replace(/,/g, '')))) wrong.add(m[0]);
  for (const shown of wrong) problems.push(`shows "${shown}", lib/siteConfig.ts says ${ratingValue} from ${ratingCount} reviews  ${path}`);

  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = toPath(decode(m[1]));
    if (!(href.startsWith('/') || href.startsWith('#')) || href.startsWith('//')) continue;
    const [target, hash] = href.split('#');
    const targetPath = (target || path).split('?')[0];
    if (!linkedFrom.has(targetPath)) linkedFrom.set(targetPath, path);
    if (hash) anchors.push([path, targetPath, hash]);
  }
}

for (const [target, from] of linkedFrom) {
  if (!pages.has(target)) record(target, await get(target));
  const { status } = pages.get(target);
  if (status !== 200) problems.push(`HTTP ${status}  ${target}  (linked from ${from})`);
}

const seenAnchors = new Set();
for (const [from, target, hash] of anchors) {
  const key = `${target}#${hash}`;
  if (seenAnchors.has(key)) continue;
  seenAnchors.add(key);
  const page = pages.get(target);
  if (page?.status === 200 && !page.ids.has(decodeURIComponent(hash))) problems.push(`no element with id "${hash}"  ${target}  (linked from ${from})`);
}

if (notes.length) console.log(`Notes (${notes.length}):\n  ` + notes.join('\n  '));
if (problems.length) console.log(`Problems (${problems.length}):\n  ` + problems.join('\n  '));
console.log(`\nChecked ${routes.length} sitemap pages and ${linkedFrom.size} internal link targets on ${base}: ${problems.length} problem(s), ${notes.length} note(s).`);
process.exit(problems.length ? 1 : 0);
