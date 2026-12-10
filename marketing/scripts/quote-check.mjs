#!/usr/bin/env node
/**
 * Quotation check for a blog post. No LLM, no network.
 *
 *   node marketing/scripts/quote-check.mjs content/blog/<slug>.md <folder of saved source texts>
 *   node marketing/scripts/quote-check.mjs <post.md> <folder> --text   # also write a readable .txt copy of each page
 *
 * Every passage the post puts in double quotation marks (four words or more) must occur word for
 * word in one of the saved sources: .txt, .md, .html, .htm, .xml and .json files in that folder.
 * A quotation that the source splits with a page footer or header is accepted when both halves are
 * found close together. Shorter quoted terms ("Nut", "Contains") are counted but not checked.
 *
 * With --text, each .html, .xml or .json source also gets a plain-text copy beside it (name.text.txt),
 * one paragraph per line, so a person or the fact-checker can read the page without the markup.
 *
 * Exit code 0 when every quotation is found, 1 when one is not, 2 on wrong usage.
 */
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join, extname, basename } from "node:path";

const [postPath, srcDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const writeText = process.argv.includes("--text");
if (!postPath || !srcDir || !existsSync(postPath) || !existsSync(srcDir) || !statSync(srcDir).isDirectory()) {
  console.error("usage: node marketing/scripts/quote-check.mjs <post.md> <folder of saved source texts>");
  process.exit(2);
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: "-", mdash: "-", hellip: "..." };
const decode = (t) =>
  t
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
const stripTags = (t) => t.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!\[CDATA\[|\]\]>/g, " ").replace(/<[^>]+>/g, " ");
// Feeds carry escaped HTML inside XML, so decode and strip twice.
const fromMarkup = (t) => decode(stripTags(decode(stripTags(t))));
const norm = (t) =>
  t
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/[\u00a0\u2009\u202f]/g, " ")
    .replace(/\u00ad/g, "")
    .replace(/\s+/g, " ")
    .replace(/ ([.,;:])/g, "$1")
    .trim();
// Paragraph-per-line text of a page, for reading. Block endings become line breaks before the tags go.
const readable = (t) =>
  fromMarkup(t.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<\/(p|div|li|h[1-6]|tr|section|article|ul|ol|table|blockquote|title)>|<br\s*\/?>/gi, "\n"))
    .split("\n")
    .map((l) => norm(l))
    .filter(Boolean)
    .join("\n");
const strings = (v, out = []) => {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
};

const sources = [];
for (const name of readdirSync(srcDir).sort()) {
  const p = join(srcDir, name);
  const ext = extname(name).toLowerCase();
  if (!statSync(p).isFile() || ![".txt", ".md", ".html", ".htm", ".xml", ".json"].includes(ext)) continue;
  let raw = readFileSync(p, "utf8");
  if (ext === ".json") {
    try {
      raw = strings(JSON.parse(raw)).join("\n");
    } catch {
      /* not valid JSON: read it as text */
    }
  }
  const marked = ext !== ".txt" && ext !== ".md";
  if (marked && writeText) {
    const copy = join(srcDir, `${basename(name, ext)}.text.txt`);
    if (!existsSync(copy)) writeFileSync(copy, readable(raw) + "\n");
  }
  const text = norm(marked ? fromMarkup(raw) : raw);
  sources.push({ name, text, lower: text.toLowerCase() });
}
if (!sources.length) {
  console.error(`No source texts in ${srcDir}. Save each source as .txt or .html before quoting from it.`);
  process.exit(2);
}

// The title is the post's own wording even when it sits in quotation marks.
const post = readFileSync(postPath, "utf8").replace(/^title:.*$/m, "");
const quotes = [...norm(post.replace(/\n/g, " \n ")).matchAll(/"([^"]{2,600})"/g)].map((m) => m[1].trim());

const GAP = 300; // characters a page footer or header may take between the two halves
const find = (q) => {
  const needle = q.replace(/[.,;:]+$/, "");
  for (const s of sources) if (s.text.includes(needle)) return { how: "OK", where: s.name };
  const low = needle.toLowerCase();
  for (const s of sources) if (s.lower.includes(low)) return { how: "OK (case differs)", where: s.name };
  const words = low.split(" ");
  for (let i = 3; i <= words.length - 3; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    for (const s of sources) {
      let from = 0;
      for (;;) {
        const pa = s.lower.indexOf(a, from);
        if (pa < 0) break;
        const end = pa + a.length;
        const pb = s.lower.indexOf(b, end);
        if (pb >= 0 && pb - end <= GAP) return { how: "OK (split by a page break)", where: s.name };
        from = pa + 1;
      }
    }
  }
  return null;
};

let missing = 0;
let short = 0;
let checked = 0;
for (const q of quotes) {
  if (q.split(" ").length < 4) {
    short++;
    continue;
  }
  checked++;
  const hit = find(q);
  if (hit) console.log(`  ${hit.how.padEnd(26)} ${hit.where}  |  ${q.slice(0, 90)}`);
  else {
    missing++;
    console.log(`x NOT FOUND${" ".repeat(18)}  |  ${q.slice(0, 160)}`);
  }
}
console.log(`\n${basename(postPath)}: ${checked} quotation(s) checked against ${sources.length} source file(s), ${short} short quoted term(s) skipped, ${missing} not found.`);
if (missing) console.log("Fix each one: match the source word for word, or rewrite the sentence in your own words without quotation marks.");
process.exit(missing ? 1 : 0);
