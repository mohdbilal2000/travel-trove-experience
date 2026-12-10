# Fact base: the only source of claims for marketing drafts

Rule: if a claim is not here or in a data file named here, do not write it. Prices are never
typed from memory: read `data/plans/*.ts` (plan price) or `app/guide-booking/page.tsx` (guide
prices). Update this file when the owner confirms or corrects something.

Last reviewed: 2026-11-27

## Identity (source: `lib/siteConfig.ts`)

- Name: Guide India Tours. Based in Agra, Uttar Pradesh. Founded 2004 (site and Google Business Profile).
- Address: 31A/110, Shamsabad Road, Jangjeet Nagar, Rajpur, Agra, Uttar Pradesh 282001, India.
- Call +91 94100 00991. WhatsApp +91 89798 10991. info@guideindiatours.com. Open 24 hours.
- Google rating 4.9 from 442 reviews (read from the Google Maps listing on 2 Dec 2026; `node marketing/scripts/gbp-check.mjs` re-reads it). The listing shows the call number +91 94100 00991 and the address below. Tripadvisor listing has few reviews; do not quote a Tripadvisor number.
- Website: https://www.guideindiatours.com

## Services we can describe

- Private tours with a government-approved licensed guide and a professional driver in a private air-conditioned vehicle.
- Golden Triangle (Delhi, Agra, Jaipur), Rajasthan extensions, same-day Agra from Delhi, Taj Mahal sunrise tour, Delhi and Jaipur day tours, Rajasthan 10-day route.
- Golden Triangle Photography Expedition: 6 days, photography guide and workshops (plan 21).
- Last-minute bookings: we take guide and transport bookings, and can arrange hotels, even one or two days before the start date. Everything is as per availability, nothing is guaranteed until confirmed in writing, and in practice we usually have what guests need. (Owner statement, 25 Nov 2026.)
- Quotes are written, in the guest's own currency, listing what is and is not included. Website prices are shown in US dollars as "from" prices per adult, for a typical twin-share booking in the standard hotel tier.
- Customised tours are built around the guest's interests, including photography.
- Payment policy (owner decision, 27 Nov 2026): 25% advance to confirm, balance on arrival on the first day of the tour. Cancellation terms: do not state figures until the owner settles them; link to `/refund-policy` instead.

## Guides and languages (source: `data/multilingualGuide.ts`)

- Available: English, French, German, Spanish, Italian, Russian. Hindi is on the site's language list.
- On request: Japanese, Chinese, Portuguese, Korean, Malay.

## Taj Mahal facts already published on the site

- Closed every Friday for general viewing; open the other six days, public holidays included. Official rule (tajmahal.gov.in, read 10 Dec 2026): opens 30 minutes before sunrise, closes 30 minutes before sunset; gate ticket counters from one hour before sunrise to 45 minutes before sunset. Worked out from sunrise and sunset in Agra (`lib/tajHours.ts`, checked against US Naval Observatory tables), the gates open between about 4:55 AM in June and about 6:40 AM in January, and close between about 4:55 PM in late November and December and about 6:45 PM in June and July. Always say 'about'; never give a fixed clock time without a date.
- Tickets are sold at the East and West gates; the South Gate is exit only. Buying online takes 50 rupees off a foreign visitor ticket. Official booking sites named by tajmahal.gov.in: asi.payumoney.com and asiagracircle.in.
- Other Agra monuments stay open on Fridays. Foreign visitor fees (official table): Agra Fort 650 (600 on Fridays or after visiting the Taj), Fatehpur Sikri 610 (600), Itimad-ud-Daulah 310 (300), Akbar's Tomb Sikandra 310 (300), Mehtab Bagh 300.
- Night viewing (official page): five nights a month around the full moon, 8:00 PM to 11:59 PM, batches of up to 50 people for 30 minutes, not on Fridays or during Ramzan. Do not quote night ticket prices.
- Foreign visitor ticket: 1,100 rupees plus 200 rupees for the main mausoleum chamber. Children under 15 enter free of charge.
- Photography allowed in the gardens, platform and mosque area; banned only inside the central mausoleum chamber. Tripods, monopods, gimbals and drones are not allowed.
- Source pages: `/taj-mahal-opening-hours`, `/taj-mahal-tickets`, `/taj-mahal-photography-guide`, `/taj-mahal-dress-code`.

## Pages that exist (link to these)

`/same-day-agra-tour-from-delhi`, `/taj-mahal-sunrise-tour`, `/rajasthan-golden-triangle-tour`,
`/last-minute-golden-triangle-tour`, `/golden-triangle-photography-tour`, `/golden-triangle-tours`,
`/agra-tours`, `/delhi-tours`, `/jaipur-tours`, `/plan-your-trip` and `/plan-your-trip/<country>`,
`/guide-booking`, `/contact`, `/reviews`, `/about/avneesh-dixit`, `/about/bilal`, `/blog/...`.

## Never claim

- A guarantee of availability, weather, sunrise views or any outcome.
- "Best", "number one", "cheapest", "lowest price" or any ranking without evidence.
- A photographer for hire on any tour. We offer a photography tour (plan 21); we do not sell a photographer add-on.
- Prices that are not in the data files. Discounts, offers or surcharges that the owner has not stated.
- The names, photos or quotes of guests without their written consent. Never name a child.
- Any other company's name in a comparison.

## Unverified: ask the owner before using

- "15,000+ travellers guided" (appears on the site, source unknown).
- "Male and female guides" availability.
- Luxury plans that list a "professional photography session" or "personal photographer services" (plans 2004, 4006, 4018, 4026, 4036, 27). The owner has said photographers are not offered; confirm and fix the plan data.
- Founding year: the site says 2004; an older itinerary document said 2007.
- Exact name of the licensing ministry ("Ministry of Tourism" is what the site uses).
- Plan 2000 and 2001 start times: descriptions and FAQs disagree.
