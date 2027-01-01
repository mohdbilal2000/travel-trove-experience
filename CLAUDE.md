# Guide India Tours — working notes

This repo is the Guide India Tours website (Next.js 16 / React 19 / Tailwind / app router),
deployed to Vercel at www.guideindiatours.com.

Alongside the site, this project is used to produce **client quotation PDFs**. The
framework below is the company standard and applies to every quotation.


## Client files: back up every time (standing rule, 29 Nov 2026)

The session container is temporary: the scratchpad is wiped on a reset, and client files are never committed (the repo is public).
After every new or changed client quotation, itinerary or register entry, **save the PDF and the register to the owner's private Google Drive folder "GIT Clients"** (search for it by name; create it only if it is missing) and say so in one line.
Never rely on the scratchpad as the only copy.

## Owner's standing quote defaults (9 Dec 2026)

- **Payment terms:** 40% advance, balance in cash on arrival (unless the owner says otherwise for a client).
- **Currency:** USD, converted at **today's** USD/INR rate (check it live, e.g. open.er-api.com; 9 Dec 2026 = 92.67), not an old rate.
- Profit % comes from the owner each time; apply it to the cost note (cost x (1 + profit)). Round per-person up.
- **GST point (10 Dec 2026):** every quote's payment terms carry one extra point, "18% GST is applicable on the payment." `build_v2.py` adds it automatically (override with `"gst_point"`, disable with `""`). Quoted prices are **exclusive of GST** (owner, 20 Dec 2026), so never write "with all applicable GST and taxes" in Included. **GST is mentioned only in the payment terms (that one point), nowhere else in the quote** (owner, 20 Dec 2026).
- **Price per person only, no group total** (owner, 20 Dec 2026), unless the owner asks for a total.
- **Spanish quotes:** set `"lang": "es"` in the JSON; `i18n_es.py` translates the standard sections (Services, terms, policies, bank labels, footer). Write the client content in Spanish in the JSON.

---

# Quotation framework

## Quotation theme v2 — current standard (15 Nov 2026, owner's instruction; overrides the rules below where they conflict)

Every new quotation is built with `scripts/quote-generator/template/build_v2.py` (theme "Taj Dawn": calm teal,
sunrise saffron, warm cream; logo, fonts and the verbatim Services copy are unchanged). Run from the template folder:
`python3 build_v2.py quotes/<client>.json out.html && node measure.cjs out.html && node render.cjs out.html out.pdf`, then delete `out.html`.
All client content lives in a JSON file; copy `quotes/example-sample.json` and edit it (never reuse another client's details).

- **Order:** cover, **01 Your Comfort** (relaxed, no brain fog: the client's chosen times are the times, meals at their pace,
  swap/skip freely, one driver, no shopping stops, WhatsApp support), **02 Itinerary** (timed, with dates and weekdays),
  **03 What you get / what you do not** (transparent), **04 Price: per person AND total**, Services Provided, booking
  terms + payment/cancellation policy, payment details, closing.
- **Price:** show a breakdown (vehicle, guide, tickets, etc.) plus a clear **per person** box and **total** box, in the
  client's currency. Never show supplier cost or our margin. If the owner says "tickets cost to cost", tickets are charged
  at the exact official price with no markup. Never guess ticket prices: ask for the figures.
- **Photos:** free (Unsplash licence) images in `template/photos/`, always shown at their natural aspect ratio, never
  cropped (`height:auto`, no `object-fit:cover`). Do not use the website's `getty-images-*` files: they are Unsplash+.
  Only caption a photo with what it really shows. Photos are decoration, not itinerary: never add attractions to a plan.
- Promises on the Comfort page must be things the company really does; do not invent services.
- **Itinerary-only PDFs** (no price yet): set `"itinerary_only": true` in the JSON, with `pages` (which days go on which sheet), `vehicle_page` and `meta_html`. No price, terms or bank page is produced. Keep every day to 3 places at most unless the owner says otherwise. Optional `vehicle_page.table` (`label`, `cols`, `rows`, `total`) adds a table under the tiles, e.g. the accommodation plan. The footer reference reads "Itinerary", not "Quotation".

## Design system — preserve, do not redesign

The existing quotation look is the design system. Keep it exactly:

- Guide India Tours branding and logo treatment
- Maroon `#800000`, gold `#D6B641`, ivory `#FAF4E1`, royal/navy `#2C3E50`, sandalwood `#A38454`
- Fonts: Playfair Display (headings), Inter (body), Cormorant Garamond (wordmark)
- Existing heading hierarchy, letter-spacing, section-number style, divider lines,
  cards, tables, header and footer
- Premium editorial / travel-brochure feel, generous spacing

Never turn it into a generic corporate quote, a Word document, an invoice, or a
colourful flyer.

## The reference document

`scripts/quote-generator/template/git-quotation-reference.html` is the current standard,
committed so it survives a container reset. **Start every new Guide India Tours quotation
from it** &mdash; swap the client content, keep the structure, the CSS and the standard
sections. `measure.cjs` beside it prints sheet heights at print width (A4 = 1123px);
`render.cjs` writes the PDF. Measure before rendering, and never let a page overflow or
sit nearly empty.

Sign the closing **"Guide India Tours"**, not an individual's name.

## Logo and platform badges

- The **company logo** is the round maroon seal ("Guide India Tours, Premium Tours in India") that the live website
  shows: `https://www.guideindiatours.com/logo.png`. It is committed as `scripts/quote-generator/template/logo.png`
  and `build_v2.py` places it in the masthead. **Never use `public/favicon.svg`** (the old maroon square): it is not the
  logo and the owner rejected it (7 Dec 2026). Before any quotation, check the live site header for the current logo.
- The **last page**, between the closing and the footer, carries an "Also find us on"
  strip: Tripadvisor (with the green `#34E0A1` circle), GetYourGuide `#FF5533`,
  Klook `#FF5722`, Viator `#328E6E` — set as wordmarks in the platforms' own colours,
  exactly as `components/home/HomeSections.tsx` does on the website. Do not draw
  imitation versions of those companies' logos.
- Only list platforms Guide India Tours is genuinely on.

## Section order — do not change

```
COVER / QUOTATION HEADER
01  Client & Trip Overview
02  Your Journey
03  Services Provided
04  Inclusions & Exclusions
05  Package Price
    Important Information      (only when relevant)
06  Booking Process & Terms
    Payment Policy + Cancellation Policy
07  Payment Details
FINAL PERSONALISED CLOSING
    Also Find Us On  +  footer
```

**Price must never appear before** the client has seen their trip details, the
itinerary, our services, and the inclusions/exclusions. The document
reads as a prepared proposal, not a price sheet.

## Section rules

**01 Client & Trip Overview** — information-card layout. Only fields that exist for
this client: Prepared For, Travellers, Adults, Children + ages, Travel Dates, Duration,
Route, Guide/Language, Pickup, Drop-off, Nationality, Special Requirements. Omit any
field with no data. Never invent one.

**02 Your Journey** — day-by-day. Each day: day number, date (if known), route, short
day title, detailed text. Only the itinerary supplied for this client. Never add
attractions because they are popular locally. May run across pages; do not shrink type
to force a fit.

**03 Services Provided** (section title on the page: "Services Provided") — this is
standard company copy and is used **verbatim** on every quotation. Layout: heading, the
subtitle line, the intro line, then a **numbered two-column list** &mdash; gold Playfair
numeral (01, 02 &hellip;) in a narrow left column, bold maroon title, short line under it,
hairline rule between items. Ten items in total. It closes with the
**maroon "Your Comfort Is Our Priority" band** (gold top rule, white serif heading, gold
letter-spaced subtitle). Not boxed cards &mdash; the boxed-card version looked repetitive
and was replaced. Do not reword, shorten or re-order the items.

> **SERVICES PROVIDED**
> Quality &middot; Comfort &middot; Safety &middot; Personal Care
>
> With Guide India Tours, your journey is more than sightseeing. We take care of the
> details so you can relax, explore and enjoy India with complete peace of mind.
>
> - **Government-Approved Professional Tourist Guide** — Experienced, knowledgeable and
>   dedicated to making every monument meaningful, interesting and enjoyable.
> - **Private Sanitized AC Transportation** — Clean, comfortable and well-maintained
>   private vehicle with a professional and courteous chauffeur.
> - **Personal Assistance Throughout Your Journey** — From arrival to departure, our team
>   is available to assist you with travel arrangements and practical needs.
> - **Smooth & Convenient Sightseeing** — Assistance with monument visits and
>   skip-the-line options wherever officially available.
> - **Complimentary Drinking Water** — Fresh bottled drinking water provided during
>   sightseeing and travel.
> - **Shoe Covers & Battery Shuttle Assistance** — Provided where applicable for added
>   comfort and convenience at selected monuments.
> - **Photography Assistance** — We help you discover beautiful viewpoints and memorable
>   photo locations and are happy to assist with taking your photographs.
> - **Authentic Local Experiences** — Discover India's history, culture, local art,
>   traditional handicrafts and live demonstrations where included in your itinerary.
> - **Flexible & Personalized Service** — We respect your interests, preferred pace and
>   comfort, adapting the experience whenever practical.
> - **Clear & Transparent Service** — Straightforward pricing with no hidden charges and
>   no unnecessary stops.
>
> **YOUR COMFORT IS OUR PRIORITY**
> Professional Service &middot; Local Knowledge &middot; Personal Attention &middot;
> Genuine Hospitality &middot; Peace of Mind

The emoji in the source copy are for WhatsApp only — the PDF uses the card styling
instead. This section is company-wide service standard, not client-specific, so it does
not count as carrying content over from another client's quotation.

**04 Inclusions & Exclusions** — existing two-column Included / Not Included layout.
Concise, scannable. Invent nothing on either side.

**05 Package Price** — existing premium pricing-table style. Vehicle option, per-person
price only &mdash; **no group totals** &mdash; in the client's own currency, rounded up to a
clean figure so the margin never falls below target. Columns: Vehicle / Per Person /
Suitability. Multiple vehicle options clearly separated, the top vehicle carrying the
maroon PREMIUM badge. Use the exact supplied figures; never alter commercial numbers or
hide mandatory charges.

**Important Information** — small elegant callout, only when genuinely relevant:
monument closure days, seasonal operating periods, wildlife sightings not guaranteed,
government fee changes, timing constraints. No generic filler.

**06 Booking Process & Terms** — Part A the numbered booking steps; Part B the company
terms actually supplied. Then the two standard policy tables, side by side, each under a
gold-ruled small-caps heading, the percentage in bold maroon on the left:

| Payment policy | |
|---|---|
| 40% | At the time of confirmation |
| 40% | One month before the tour date |
| 20% | 15 days before the tour date |

| Cancellation policy | |
|---|---|
| 15% | Cancellation charge, 60 days or more before the tour |
| 50% | Of the travel cost, 59–40 days before the tour |
| 65% | Of the travel cost, 39–20 days before the tour |
| No refund | Less than 10 days before the tour |

These are company policy and go on every quotation. Never invent any other policy to
fill space.

**07 Payment Details** — existing bank-transfer card. Only the banking information
supplied, exactly as supplied. Never guess, complete or modify banking data.

**Closing** — short, human, personalised. Keep the existing footer, which carries:
Guide India Tours · India Office; 31A/110, Shamsabad Road, Jangjeet Nagar, Rajpur, Agra,
Uttar Pradesh – 282001, India; **GSTIN 09ABCFG5043N1Z4**; WhatsApp +91 8979810991;
info@guideindiatours.com; guideindiatours.com.

## Content rules

Read the client's actual information first, then generate each section from it.

**Never carry over** names, dates, prices, hotels, monuments, vehicle types, guide
languages, bank details or booking terms from another client's quotation — unless the
item is fixed company policy.

**Never invent.** If something is missing, omit it. Do not guess, do not assume, and do
not present generic travel information as client-specific.

## Layout rules

Page count follows the content — 4, 5, 6 or more is all fine. But:

- No heading stranded alone at the foot of a page; keep headings with their content
- Do not split tables awkwardly, or a single itinerary day, without reason
- A section continuing overleaf should look intentional
- Consistent margins, typography and spacing throughout
- Avoid both large dead space and overcrowding
- Do not shrink the font to save space

## Standing checks before any quotation goes out

- **Taj Mahal is closed every Friday.** Verify the weekday of the Taj day.
- **Children under 15 enter ASI monuments free.**
- Verify every stated weekday against the actual calendar.
- Check the arithmetic: cost → margin → per-person → currency conversion, both ways.
- Quote in the client's own currency.
- Sanity-check supplier notes; handwritten totals do not always match their line items.
