# Fact base: the only source of claims for marketing drafts

Rule: if a claim is not here or in a data file named here, do not write it. Prices are never
typed from memory: read `data/plans/*.ts` (plan price) or `data/guidePricing.ts` (guide
prices). Update this file when the owner confirms or corrects something.

Last reviewed: 2026-11-27

## Identity (source: `lib/siteConfig.ts`)

- Name: Guide India Tours. Based in Agra, Uttar Pradesh. Founded 2004 (site and Google Business Profile).
- Address: 31A/110, Shamsabad Road, Jangjeet Nagar, Rajpur, Agra, Uttar Pradesh 282001, India.
- Call +91 94100 00991. WhatsApp +91 89798 10991. info@guideindiatours.com. Open 24 hours.
- Google rating 4.9 from 448 reviews (read from the Google Maps listing on 22 Dec 2026; `node marketing/scripts/gbp-check.mjs` re-reads it). The listing shows the call number +91 94100 00991 and the address below. Tripadvisor listing has few reviews; do not quote a Tripadvisor number.
- Website: https://www.guideindiatours.com

## Services we can describe

- Private tours with a government-approved licensed guide and a professional driver in a private air-conditioned vehicle.
- Golden Triangle (Delhi, Agra, Jaipur), Rajasthan extensions, same-day Agra from Delhi, Taj Mahal sunrise tour, Delhi and Jaipur day tours, Rajasthan 10-day route.
- Golden Triangle Photography Expedition: 6 days, photography guide and workshops (plan 21).
- Last-minute bookings: we take guide and transport bookings, and can arrange hotels, even one or two days before the start date. Everything is as per availability, nothing is guaranteed until confirmed in writing, and in practice we usually have what guests need. (Owner statement, 25 Nov 2026.)
- Quotes are written, in the guest's own currency, listing what is and is not included. Website prices are shown in US dollars as "from" prices per adult, for a typical twin-share booking in the standard hotel tier.
- Customised tours are built around the guest's interests, including photography.
- Travellers flying in from Bengaluru (owner statement, 13 Dec 2026): 1 to 5 day tours; Agra first, then Jaipur, then Delhi if time allows; same-day Agra and back is offered. Guests book their own flights; we provide transport and a guide, also at last-minute request. Hotels: the guest books directly or we book them; we do not make money on hotels. Page: `/golden-triangle-tour-from-bangalore`. Do not state flight schedules or airlines.
- Payment policy (owner decision, 27 Nov 2026): 25% advance to confirm, balance on arrival on the first day of the tour. Cancellation terms: do not state figures until the owner settles them; link to `/refund-policy` instead.

## Guides and languages (source: `data/multilingualGuide.ts`)

- Available: English, French, German, Spanish, Italian, Russian. Hindi is on the site's language list.
- On request: Japanese, Chinese, Portuguese, Korean, Malay.

## Taj Mahal facts already published on the site

- Closed every Friday for general viewing; open the other six days, public holidays included. Official rule (tajmahal.gov.in, read 10 Dec 2026): opens 30 minutes before sunrise, closes 30 minutes before sunset; gate ticket counters from one hour before sunrise to 45 minutes before sunset. Worked out from sunrise and sunset in Agra (`lib/tajHours.ts`, checked against US Naval Observatory tables), the gates open between about 4:55 AM in June and about 6:40 AM in January, and close between about 4:55 PM in late November and December and about 6:45 PM in June and July. Always say 'about'; never give a fixed clock time without a date.
- Tickets are sold at the East and West gates; the South Gate is exit only. Buying online takes 50 rupees off a foreign visitor ticket. Official booking sites named by tajmahal.gov.in: asi.payumoney.com and asiagracircle.in.
- Online booking, as observed on 10 Dec 2026 (nothing typed, nothing paid; source page `/taj-mahal-online-ticket-booking`): asi.payumoney.com forwards to eticket.webfront.in/asi; asiagracircle.in only links to it; asi.payumoney.com/quick is a dead address and the Quick Booking form is asi.payumoney.com/quick/taj. Slots "forenoon" (valid till 12:00 PM) and "afternoon" (valid till 04:40 PM). The portal refused visit dates more than 7 days ahead. Online prices in the portal's data: 1,050 foreign, 535 SAARC/BIMSTEC, 45 Indian, plus 200 for the mausoleum. Portal terms: "Entry Fee is not refundable", "E-ticket cancellations are not permitted", original photo identity proof at entry. ASI refund policy (asi.nic.in): a failed payment is refunded automatically, started within 3 to 7 working days; support is eticketing.asi@gmail.com. Not stated by any official page, so never state it: print versus phone, a time limit in hours inside, whether a child needs a free ticket, payment methods or foreign cards.
- Other Agra monuments stay open on Fridays. Foreign visitor fees (official table): Agra Fort 650 (600 on Fridays or after visiting the Taj), Fatehpur Sikri 610 (600), Itimad-ud-Daulah 310 (300), Akbar's Tomb Sikandra 310 (300), Mehtab Bagh 300.
- Night viewing (official page): five nights a month around the full moon, 8:00 PM to 11:59 PM, batches of up to 50 people for 30 minutes, not on Fridays or during Ramzan. Do not quote night ticket prices.
- Foreign visitor ticket: 1,100 rupees plus 200 rupees for the main mausoleum chamber. Children under 15 enter free of charge.
- Photography allowed in the gardens, platform and mosque area; banned only inside the central mausoleum chamber. Tripods, monopods, gimbals and drones are not allowed.
- Source pages: `/taj-mahal-opening-hours`, `/taj-mahal-tickets`, `/taj-mahal-photography-guide`, `/taj-mahal-dress-code`.

## Delhi to Agra by road (source: `data/delhiAgraRoute.ts`, checked 10 Dec 2026)

Every page reads these from the data file. Say which kind of figure you are quoting.

- Measured (OSRM routing on OpenStreetMap data, to the Taj Mahal, by the Yamuna Expressway through Pari Chowk): Connaught Place 215 km, New Delhi Railway Station 215 km, India Gate 214 km, Hazrat Nizamuddin station 210 km, Delhi airport Terminal 3 230 km. By the old highway through Mathura: 200 to 215 km. Say "about 215 km from central Delhi" and "about 230 km from Delhi airport". Do not write "230 km from Delhi" or "145 miles".
- Official: tajmahal.gov.in lists "Delhi - 204 km", Jaipur 232 km, Mathura 56 km. The expressway authority: Yamuna Expressway is 165.5 km, Pari Chowk (Greater Noida) to Kuberpur (Agra side), six lanes, opened 9 August 2012, limit 100 km/h for light vehicles and 60 km/h for heavy vehicles, toll plazas at Jewar, Mathura and Agra. The Agra district administration (page dated 2019): the drive is "about 4-5 hours depending on traffic and time of the day"; bus terminals Idgah (8 km from the Taj) and ISBT (12 km); the airport is "a seasonal commercial airport".
- Ours (a planning figure, say so): 3.5 to 4 hours by private car, 7 to 8 hours on the road for a same-day return.
- Also measured the same way: Taj Mahal to Fatehpur Sikri 43 km (say "about 40 km"), to Jaipur 240 km, Agra Cantt station to the Taj Mahal 7 km.
- Train: only the April 2016 launch timetable of the Gatimaan Express is confirmed (Hazrat Nizamuddin 08:10, Agra Cantt 09:50; return 17:50, arriving 19:30; six days a week, not Fridays; "India's first semi high-speed train", 160 km/h). Today's timetable was not reachable, so always add "check IRCTC or call 139".
- Never state: toll amounts as current or as a total, a winter speed limit, rest-stop spacing, bus timings or fares, flight schedules, other train names or times, "fastest train", or that there is a Delhi to Agra metro (there is none).
- Source pages: `/delhi-to-agra-by-road`, `/delhi-to-agra-tour`, `/blog/delhi-to-agra-distance-and-travel-time`.

## Safety (sources read 10 Dec 2026; advisories change, so re-read before quoting)

- Never say a place, a tour or a trip is safe, and never say crime is rare. Say what official advisories say and what we do. The guard blocks both.
- US Department of State: India is "Level 2: Exercise Increased Caution" (entry dated 16 June 2025), "due to crime and terrorism"; "Violent crimes, including sexual assault, happen at tourist sites and other locations." Read from the department's advisory feed, https://travel.state.gov/_res/rss/TAsTWs.xml (its web pages refuse automated readers).
- Canada (https://travel.gc.ca/destinations/india, last updated 6 Nov 2026): "Exercise a high degree of caution"; avoid all travel to Jammu and Kashmir and within 10 km of the border with Pakistan (Gujarat, Punjab, Rajasthan); avoid non-essential travel to Manipur; women to be "particularly vigilant" in Delhi.
- UK (https://www.gov.uk/foreign-travel-advice/india, updated 7 Oct 2026; the same text as JSON at https://www.gov.uk/api/content/foreign-travel-advice/india): against all travel within 10 km of the India-Pakistan border (the Wagah-Attari crossing excepted) and to Jammu and Kashmir; against all but essential travel to Manipur.
- Neither the UK nor Canada names Delhi, Agra or Jaipur as an area to avoid.
- Numbers: 112 national emergency number, 100 police helpline, 1091 women's helpline (UK page); tourist helpline 1363 or 1800 111 363, around the clock in 12 languages (https://www.pib.gov.in/PressReleasePage.aspx?PRID=2200328).
- What we may say we do: a private air-conditioned vehicle with a professional driver, a government-approved licensed guide, no unnecessary stops, a team available from arrival to departure. Not: "with you at all times", "tourist police at every monument", "touts do not approach guided groups".
- The page that quotes all of this: `/blog/is-the-golden-triangle-safe-for-tourists`.

## Pages that exist (link to these)

`/same-day-agra-tour-from-delhi`, `/taj-mahal-sunrise-tour`, `/rajasthan-golden-triangle-tour`,
`/last-minute-golden-triangle-tour`, `/golden-triangle-photography-tour`, `/golden-triangle-tours`,
`/agra-tours`, `/delhi-tours`, `/jaipur-tours`, `/plan-your-trip` and `/plan-your-trip/<country>`,
`/guide-booking`, `/contact`, `/reviews`, `/about/avneesh-dixit`, `/about/bilal`, `/blog/...`,
`/delhi-to-agra-by-road`, `/delhi-to-agra-tour`, `/jaipur-to-agra-tour`, `/taj-mahal-online-ticket-booking`.

## Never claim

- A guarantee of availability, weather, sunrise views or any outcome.
- That a place, a tour or a trip is safe, or that crime is rare (see "Safety").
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
- The Amritsar extension lists the Wagah border ceremony. Canada's advisory (read 10 Dec 2026) advises against all travel within 10 km of the Pakistan border in Punjab; the UK excepts the ceremony. Say so to Canadian guests until the owner decides.
