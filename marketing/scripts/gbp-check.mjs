#!/usr/bin/env node
/**
 * Reads the public Google Maps listing of Guide India Tours and compares it with lib/siteConfig.ts,
 * so the rating, review count, phone number and map pin on the site never drift from Google.
 *
 *   node marketing/scripts/gbp-check.mjs            # report; exit 1 if something differs
 *   node marketing/scripts/gbp-check.mjs --write    # also update the rating, the review count and the
 *                                                   # date checked, here and in marketing/facts.md
 *
 * No API key: it reads the same embeddable map the contact page shows. If Google changes that
 * page's format the script says so and exits 2 without touching anything. --write also refuses a
 * change too large to be real (the count falling by more than a tenth, the rating moving by more
 * than 0.3): look at the listing yourself, then pass --force with --write.
 */
import { readFileSync, writeFileSync } from "node:fs";

const CONFIG = "lib/siteConfig.ts";
const FACTS = "marketing/facts.md";
const src = readFileSync(CONFIG, "utf8");
const pick = (re, what) => {
  const m = src.match(re);
  if (!m) { console.error(`Could not find ${what} in ${CONFIG}.`); process.exit(2); }
  return m[1];
};
const site = {
  embed: pick(/googleMapsEmbed:\s*"([^"]+)"/, "social.googleMapsEmbed"),
  value: pick(/rating:\s*\{\s*value:\s*"([^"]+)"/, "rating.value"),
  count: pick(/rating:\s*\{[^}]*count:\s*"([^"]+)"/, "rating.count"),
  phone: pick(/phoneDisplay:\s*"([^"]+)"/, "phoneDisplay"),
  lat: pick(/latitude:\s*"([^"]+)"/, "geo.latitude"),
  lng: pick(/longitude:\s*"([^"]+)"/, "geo.longitude"),
  postalCode: pick(/postalCode:\s*"([^"]+)"/, "address.postalCode"),
};

const res = await fetch(site.embed, { headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36", "Accept-Language": "en" } });
if (!res.ok) { console.error(`Google returned HTTP ${res.status} for the listing.`); process.exit(2); }
const html = await res.text();

// The listing block looks like: "Guide India Tours",[address lines],4.9000001,"442 reviews",...,"+91 94100 00991"
const m = html.match(/"Guide India Tours",\[([^\]]*)\],([0-9.]+),"([0-9,]+) reviews"/);
if (!m) { console.error("The listing was fetched but its format was not recognised. Nothing changed."); process.exit(2); }
const google = {
  address: m[1].replace(/\\?"/g, "").replace(/,(?=\S)/g, ", "),
  value: Number(m[2]).toFixed(1),
  count: m[3].replace(/,/g, ""),
  phone: (html.match(/"(\+91[0-9 ]{10,14})"/) || [])[1] || "",
  pin: (html.match(/\[(2[0-9]\.[0-9]+),(7[0-9]\.[0-9]+)\],"[0-9]+"\]/) || []).slice(1, 3),
};

const digits = (s) => s.replace(/\D/g, "");
const rows = [
  ["Rating", site.value, google.value, site.value === google.value],
  ["Review count", site.count, google.count, site.count === google.count],
  ["Call number", site.phone, google.phone, digits(site.phone) === digits(google.phone)],
  ["Map pin", `${site.lat}, ${site.lng}`, google.pin.join(", "), Number(site.lat) === Number(google.pin[0]) && Number(site.lng) === Number(google.pin[1])],
  ["Postal code", site.postalCode, google.address, google.address.includes(site.postalCode)],
];
let differs = false;
for (const [label, ours, theirs, same] of rows) {
  if (!same) differs = true;
  console.log(`${same ? "ok   " : "DIFF "} ${label}: site "${ours}" | Google "${theirs}"`);
}

if (process.argv.includes("--write") && (site.value !== google.value || site.count !== google.count)) {
  const implausible = Number(google.count) < Number(site.count) * 0.9 || Math.abs(Number(google.value) - Number(site.value)) > 0.3;
  if (implausible && !process.argv.includes("--force")) {
    console.error("That is a large change for one check, so nothing was written. Look at the listing, then run again with --write --force.");
    process.exit(2);
  }
  const today = new Date().toISOString().slice(0, 10);
  const next = src.replace(
    /rating:\s*\{\s*value:\s*"[^"]+",\s*count:\s*"[^"]+",\s*best:\s*"5",\s*checked:\s*"[^"]+"\s*\}/,
    `rating: { value: "${google.value}", count: "${google.count}", best: "5", checked: "${today}" }`
  );
  if (next === src) { console.error("Could not rewrite the rating line. Nothing changed."); process.exit(2); }
  writeFileSync(CONFIG, next);
  console.log(`Updated ${CONFIG}: ${google.value} from ${google.count} reviews, checked ${today}.`);

  // The fact base quotes the same two numbers, and the guard compares drafts with them.
  const facts = readFileSync(FACTS, "utf8");
  const when = new Date(`${today}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const nextFacts = facts.replace(
    /Google rating [0-9.]+ from [0-9,]+ reviews \(read from the Google Maps listing on [^;]+;/,
    `Google rating ${google.value} from ${google.count} reviews (read from the Google Maps listing on ${when};`
  );
  if (nextFacts === facts) console.log(`Could not find the rating line in ${FACTS}. Update it by hand.`);
  else { writeFileSync(FACTS, nextFacts); console.log(`Updated ${FACTS} to match.`); }
  process.exit(0);
}
process.exit(differs ? 1 : 0);
