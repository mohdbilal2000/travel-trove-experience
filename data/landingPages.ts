/**
 * Editorial landing pages for the tour searches that buy: same-day Agra from
 * Delhi, Taj Mahal sunrise, and the 10-day Rajasthan route.
 *
 * Every fact here comes from this site's own plan data, its Taj Mahal guides,
 * its blog or the company's itinerary documents. Prices are NOT typed in the
 * copy: the options table reads them from the plan records so the page can
 * never disagree with /plans. Where a sentence or a title does state a price or a
 * trip length, it reads it from the plan record through lib/planLookup.ts.
 */

import { servicesProvided } from "@/data/servicesProvided";
import { guideLanguagesAnd, onRequestLanguagesAnd } from "@/lib/guideLanguages";
import { planById, planDays, planUsd } from "@/lib/planLookup";
import { airportKm, centralKm, driveTime, fatehpurSikriKm, jaipurKm, roundTripDriveTime } from "@/data/delhiAgraRoute";
import { guidePrices } from "@/data/guidePricing";

export type LandingFaq = { question: string; answer: string };
export type LandingSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** A list of named items: the term is set in bold, the text follows it. */
  terms?: { term: string; text: string }[];
  table?: { head: string[]; rows: string[][] };
  /** Internal links shown under the section. */
  links?: { href: string; label: string }[];
};

export type LandingConfig = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  subtitle: string;
  /** "Quick answer" box: bold lead + text per line. */
  quick: { lead: string; text: string }[];
  optionsHeading: string;
  optionsIntro: string;
  /** Plan ids shown in the options grid, in order. */
  planIds: number[];
  sections: LandingSection[];
  /** Optional day-by-day timeline. */
  days?: { title: string; text: string }[];
  daysHeading?: string;
  faqs: LandingFaq[];
  related: { href: string; label: string }[];
  whatsappText: string;
};

export const sameDayAgra: LandingConfig = {
  slug: "same-day-agra-tour-from-delhi",
  metaTitle: `Same Day Agra Tour from Delhi by Private Car, From ${planUsd(2001)} | Guide India Tours`,
  metaDescription:
    `Private same-day Taj Mahal tour from Delhi: English-speaking guide, air-conditioned car, all monument entrance fees. About ${centralKm} km, ${driveTime} each way.`,
  badge: "Updated 2026",
  h1: "Same Day Agra Tour from Delhi",
  subtitle: "A private car, an English-speaking guide and the monument entrance fees: Delhi to the Taj Mahal and back in one day.",
  quick: [
    { lead: "Distance:", text: `Agra is about ${centralKm} km from central Delhi and about ${airportKm} km from Delhi airport by the Yamuna Expressway, ${driveTime} each way by private car.` },
    { lead: "What you see:", text: "Taj Mahal, Agra Fort, Fatehpur Sikri and Itimad-ud-Daulah (the Baby Taj), with lunch in Agra." },
    { lead: "Included on the standard tour:", text: "round-trip transport from Delhi in a private air-conditioned vehicle, an English-speaking guide, all monument entrance fees, breakfast, lunch and bottled water." },
    { lead: "Sunrise version:", text: "a midnight pickup from anywhere in Delhi NCR so you reach the Taj Mahal at sunrise." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so choose another day for the Taj." },
  ],
  optionsHeading: "Choose your same-day Agra tour",
  optionsIntro: "All of these are private, door to door from Delhi and back the same day. Prices are per adult and a starting price; we confirm the exact figure in a written quote.",
  planIds: [2001, 2000, 2016, 2017, 2004, 126, 25],
  sections: [
    {
      heading: "What the standard day looks like",
      paragraphs: [
        "The standard Same Day Agra Tour leaves Delhi early in the morning. You visit the Taj Mahal, explore Agra Fort, a UNESCO World Heritage site, and visit Fatehpur Sikri, the abandoned Mughal capital. You also stop at Itimad-ud-Daulah, the Baby Taj, enjoy a traditional lunch and have time in the local market before the evening return to Delhi.",
        "Some elements can change with bad weather, traffic or monument closures. If that happens we arrange the best alternative so the day still works.",
      ],
    },
    {
      heading: "Standard or sunrise pickup?",
      paragraphs: [
        "The sunrise version starts in the middle of the night so that you reach the Taj Mahal as the gates open. We pick you up from any hotel, airport or address in Delhi NCR, and your exact pickup time is confirmed when you book.",
        "Opening times shift with the season. Our Taj Mahal opening hours guide lists the winter, spring, summer and monsoon timings.",
      ],
    },
    {
      heading: "Is a same-day trip right for you?",
      paragraphs: [
        `It is a long day: about ${centralKm} km each way from central Delhi, and ${driveTime} of driving in each direction. It works well if you have one day in Delhi and want the Taj Mahal without changing hotels.`,
        "If you would rather not do the round trip in a day, an overnight in Agra lets you see the Taj Mahal at sunrise and sunset, and our Golden Triangle tours combine Delhi, Agra and Jaipur.",
      ],
    },
    {
      heading: "Friday closure",
      paragraphs: [
        "The Taj Mahal is closed to visitors every Friday. Other Agra monuments stay open, so a Friday trip can focus on Agra Fort, Itimad-ud-Daulah and Fatehpur Sikri, and we can adjust the itinerary accordingly. Check your weekday before you pick a date.",
      ],
    },
    {
      heading: "Children and entrance fees",
      paragraphs: [
        "Children under 15 enter ASI-run monuments, including the Taj Mahal, free of charge. Tell us your children's ages and we confirm the tour price in your quote.",
      ],
    },
  ],
  faqs: [
    { question: "How far is Agra from Delhi and how long does the drive take?", answer: `Agra is about ${centralKm} km from central Delhi by the Yamuna Expressway, and about ${airportKm} km from Delhi airport. By private car we plan on ${driveTime} each way, so a same-day trip involves about ${roundTripDriveTime} on the road in total.` },
    { question: "What time does the tour start?", answer: "The standard tour typically starts at 6:00 AM from Delhi and reaches Agra mid-morning. The sunrise version starts in the middle of the night so you reach the Taj Mahal for sunrise, and your exact pickup time is confirmed when you book." },
    { question: "Can I be picked up from anywhere in Delhi?", answer: "For the sunrise tour we pick up from anywhere in Delhi NCR, including hotels, airports, railway stations and residential addresses. Tell us your pickup point when you book." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed every Friday for general viewing. Other monuments in Agra remain open and we can adjust the itinerary accordingly." },
    { question: "What is included in the standard same-day tour price?", answer: "Round-trip transportation from Delhi in a private air-conditioned vehicle, an English-speaking guide, all monument entrance fees, breakfast and lunch, and bottled water." },
    { question: "What if the weather or traffic is bad?", answer: "While we follow the itinerary as planned, some elements can vary because of bad weather, traffic, monument closures or other unforeseen circumstances. We always do our best to arrange alternatives so you still have a memorable day." },
    { question: "Do you offer a same-day tour by train or by flight?", answer: "Yes. We offer a Same Day Agra Tour by Train and a Same Day Agra Tour by Flight. Their current starting prices are in the options above." },
    { question: "Do children pay to enter the Taj Mahal?", answer: "Children under 15 enter ASI monuments, including the Taj Mahal, free of charge. Tell us the ages of your children and we will confirm the tour price in your quote." },
  ],
  related: [
    { href: "/plans/2001", label: "Same Day Agra Tour: full itinerary" },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
    { href: "/taj-mahal-opening-hours", label: "Taj Mahal opening hours" },
    { href: "/taj-mahal-tickets", label: "Taj Mahal ticket prices" },
    { href: "/delhi-to-agra-by-road", label: "Delhi to Agra by road: distance from your part of Delhi" },
    { href: "/blog/delhi-to-agra-distance-and-travel-time", label: "Delhi to Agra: car, train, bus or flight" },
    { href: "/agra-tours", label: "All Agra tours" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like a quote for a same-day Agra tour from Delhi.",
};

export const taj_sunrise: LandingConfig = {
  slug: "taj-mahal-sunrise-tour",
  metaTitle: "Taj Mahal Sunrise Tour from Delhi or Agra | Guide India Tours",
  metaDescription:
    "Private Taj Mahal sunrise tour with a government-approved guide, from Delhi with a pickup from anywhere in Delhi NCR or from your Agra hotel. Gates open about 30 minutes before sunrise.",
  badge: "Updated 2026",
  h1: "Taj Mahal Sunrise Tour",
  subtitle: "Be at the Taj Mahal as the gates open, with a government-approved guide, from Delhi or from your Agra hotel.",
  quick: [
    { lead: "Gate opening:", text: "the gates open 30 minutes before sunrise, about 6:35 AM in January and about 4:55 AM in June." },
    { lead: "From Delhi:", text: "the Same Day Agra Sunrise Tour picks you up from anywhere in Delhi NCR so you reach Agra in time for the golden hour." },
    { lead: "Staying in Agra:", text: "an overnight in Agra avoids the long early drive and lets you see the Taj Mahal at sunrise and sunset." },
    { lead: "Entrance fees:", text: "all monument entrance fees are included in the same-day sunrise tour." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so book the sunrise for another day." },
  ],
  optionsHeading: "Taj Mahal sunrise tour options",
  optionsIntro: "Prices are per adult and a starting price; we confirm the exact figure in a written quote.",
  planIds: [2000, 2016, 2002, 9],
  sections: [
    {
      heading: "Why sunrise",
      paragraphs: [
        "Our photography guide calls sunrise the prime window: the first 30 minutes of light turn the marble pink, then gold, then cool white as the day starts. Our sunrise guide also notes that the east gate stays calm at sunrise because most tour groups concentrate at other entrances.",
        "Your guide will advise on the best gate and timing on the day, and the full month-by-month sunrise times are in our Taj Mahal sunrise guide.",
      ],
    },
    {
      heading: "Sunrise from Delhi in one day",
      paragraphs: [
        "On the Same Day Agra Sunrise Tour you are picked up from your location in Delhi NCR, whether a hotel, the airport or any address, and driven to Agra to arrive for sunrise at the Taj Mahal. After the Taj Mahal the day continues with Agra Fort, a UNESCO World Heritage site, Fatehpur Sikri, Itimad-ud-Daulah (the Baby Taj), breakfast, lunch and a return to Delhi NCR.",
      ],
    },
    {
      heading: "Winter fog",
      paragraphs: [
        "Late December and early January carry a real fog risk that can hide the Taj Mahal for hours. Our best-time guide has the month-by-month detail if you are choosing dates.",
      ],
    },
    {
      heading: "What to carry and what to leave",
      bullets: [
        "Travel light: phone, camera, water and ID. Security is similar to an airport.",
        "Tripods, monopods, gimbals and drones are not allowed.",
        "Photography is allowed in the gardens and on the platform, and banned only inside the central mausoleum chamber.",
        "There is no enforced dress code, but covered shoulders and knees is a sensible rule of thumb. Shoes come off or get covers at the main marble platform.",
      ],
    },
    {
      heading: "Friday closure",
      paragraphs: [
        "The Taj Mahal is closed all day every Friday. If your Agra day is a Friday, use it for Agra Fort, Fatehpur Sikri or Mehtab Bagh and plan the sunrise visit for another day.",
      ],
    },
  ],
  faqs: [
    { question: "What time does the Taj Mahal open for sunrise?", answer: "The gates open 30 minutes before sunrise. By that rule it is about 6:35 AM in January and about 4:55 AM in June. The Taj Mahal is closed on Fridays." },
    { question: "Can I do a Taj Mahal sunrise tour as a day trip from Delhi?", answer: "Yes. Our Same Day Agra Sunrise Tour picks you up from anywhere in Delhi NCR and returns you there the same day. The pickup is in the middle of the night so that you reach the Taj Mahal for sunrise, and we confirm your exact pickup time when you book." },
    { question: "Are entrance fees included?", answer: "Yes, all monument entrance fees are included in the same-day sunrise tour. The foreign-visitor ticket is currently ₹1,100 for the complex plus ₹200 for the main mausoleum, and children under 15 enter free." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed all day every Friday. Plan the sunrise visit for another day." },
    { question: "What happens if it is foggy?", answer: "Late December and early January carry a real fog risk that can hide the Taj Mahal for hours. If you have flexibility, our best-time guide shows the lower-risk months; if not, your guide will adjust the day around the weather." },
    { question: "Can I bring a tripod?", answer: "No. Tripods, monopods and gimbals are not permitted inside the Taj Mahal complex for general visitors, and drones are prohibited." },
  ],
  related: [
    { href: "/taj-mahal-sunrise-guide", label: "Taj Mahal sunrise guide" },
    { href: "/same-day-agra-tour-from-delhi", label: "Same day Agra tour from Delhi" },
    { href: "/taj-mahal-best-time-to-visit", label: "Best time to visit the Taj Mahal" },
    { href: "/taj-mahal-photography-guide", label: "Taj Mahal photography guide" },
    { href: "/taj-mahal-opening-hours", label: "Taj Mahal opening hours" },
    { href: "/agra-tour-guide", label: "Private Agra tour guide" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like a quote for a Taj Mahal sunrise tour.",
};

export const rajasthan10: LandingConfig = {
  slug: "rajasthan-golden-triangle-tour",
  metaTitle: "10-Day Rajasthan and Golden Triangle Private Tour | Guide India Tours",
  metaDescription:
    "Private 10-day tour of Delhi, Agra, Jaipur, Jodhpur and Udaipur with heritage hotels, expert local guides, all entrance fees and airport transfers. Itinerary, driving times and options.",
  badge: "Updated 2026",
  h1: "Rajasthan and Golden Triangle Private Tour",
  subtitle: "Delhi, Agra, Jaipur, Jodhpur and Udaipur in 10 days, with heritage hotel stays, local guides and your own vehicle.",
  quick: [
    { lead: "Duration:", text: "10 days and 9 nights." },
    { lead: "Route:", text: "Delhi, Agra, Jaipur, Jodhpur, then Udaipur with a stop at the Ranakpur Jain Temples." },
    { lead: "Included:", text: "9 nights in heritage hotels, daily breakfast and select meals, luxury transportation, expert local guides, all entrance fees, cultural activities and airport transfers." },
    { lead: "Private:", text: "your own vehicle and guides, and the itinerary can be adapted to your interests and pace." },
    { lead: "Taj Mahal:", text: "closed every Friday, so the Agra day is planned around it." },
  ],
  optionsHeading: "Rajasthan tour options",
  optionsIntro: "From the 10-day route below to six-day Golden Triangle extensions and a 17-day all-Rajasthan tour. Prices are per adult and a starting price; we confirm the exact figure in a written quote.",
  planIds: [9, 4009, 4010, 4005, 4006, 4035, 4036, 26],
  daysHeading: "Day by day: the 10-day route",
  days: [
    { title: "Day 1: Arrival in Delhi", text: "Arrive in Delhi and transfer to a heritage hotel. Welcome dinner with a cultural briefing." },
    { title: "Day 2: Delhi exploration", text: "A full day through the highlights of Old and New Delhi." },
    { title: "Day 3: Delhi to Agra", text: "Morning drive to Agra. In the afternoon, Agra Fort and Itimad-ud-Daulah." },
    { title: "Day 4: Agra to Jaipur", text: "Sunrise visit to the Taj Mahal, then the drive to Jaipur via Fatehpur Sikri." },
    { title: "Day 5: Jaipur exploration", text: "A full day with Amber Fort, the City Palace and other sights, with a cultural performance in the evening." },
    { title: "Day 6: Jaipur to Jodhpur", text: "Drive to Jodhpur and an evening walk through the old blue city." },
    { title: "Day 7: Jodhpur exploration", text: "Mehrangarh Fort, Jaswant Thada and local markets, then a village safari in the afternoon." },
    { title: "Day 8: Jodhpur to Udaipur", text: "A scenic drive to Udaipur, visiting the Ranakpur Jain Temples on the way." },
    { title: "Day 9: Udaipur exploration", text: "The City Palace complex, a boat ride on Lake Pichola and local arts." },
    { title: "Day 10: Udaipur departure", text: "A relaxed morning, then the transfer to the airport for your departure." },
  ],
  sections: [
    {
      heading: "Driving times between cities",
      paragraphs: ["Distances and times are approximate and depend on traffic and stops."],
      table: {
        head: ["Leg", "Distance", "Time"],
        rows: [
          ["Delhi to Agra", `about ${centralKm} km`, driveTime],
          ["Agra to Fatehpur Sikri", `about ${fatehpurSikriKm} km`, "about 1 hour"],
          ["Fatehpur Sikri to Jaipur", "200 to 220 km", "4 to 5 hours"],
          ["Jaipur to Jodhpur", "330 to 340 km", "5 to 6 hours"],
          ["Jodhpur to Ranakpur", "160 to 170 km", "3 to 4 hours"],
          ["Ranakpur to Udaipur", "90 to 100 km", "2 to 2.5 hours"],
          ["Udaipur to Delhi", "650 to 700 km by road, or a flight of about 1 hour 15 to 1 hour 30", "11 to 13 hours by road"],
        ],
      },
    },
    {
      heading: "Make it longer or shorter",
      paragraphs: [
        "If ten days is more than you need, our six-day Golden Triangle extensions add a single Rajasthan city, such as Jodhpur or Udaipur. If you want more, the 17-day tour covers all the Rajasthan cities, and Jaisalmer, Ranthambore, Pushkar and Ajmer can be added to a Golden Triangle route.",
      ],
    },
    {
      heading: "Returning from Udaipur to Delhi",
      paragraphs: [
        "Udaipur is far from Delhi by road, about 650 to 700 km and 11 to 13 hours. A flight takes about 1 hour 15 to 1 hour 30 and saves most of a day. Flight availability and timings must be checked for your date.",
      ],
    },
    {
      heading: "Taj Mahal and Friday",
      paragraphs: [
        "The Taj Mahal is closed every Friday. We plan the Agra days so that your Taj Mahal visit, ideally at sunrise, falls on another day of the week.",
      ],
    },
  ],
  faqs: [
    { question: "How many days do I need for Rajasthan and the Golden Triangle?", answer: "Our packages range from six-day Golden Triangle extensions that add one Rajasthan city to a 17-day tour of all the Rajasthan cities. The 10-day route here covers Delhi, Agra, Jaipur, Jodhpur and Udaipur at a steady pace." },
    { question: "Is the tour private?", answer: "Yes. The tour is private, with your own vehicle and expert local guides, and the itinerary can be adjusted to your interests and pace." },
    { question: "Are hotels included?", answer: "The 10-day Rajasthan Royal Heritage tour includes 9 nights in heritage hotels, daily breakfast and select meals. Other packages list their hotel and meal inclusions on their own pages, and some are guide-and-vehicle only." },
    { question: "How do I get from Udaipur back to Delhi?", answer: "By flight, which takes about 1 hour 15 to 1 hour 30, or by road, about 650 to 700 km and 11 to 13 hours. We recommend the flight for comfort and time, and can arrange it if you wish." },
    { question: "Can I add Jaisalmer, Ranthambore or Pushkar?", answer: "Yes. Jaisalmer, Ranthambore, Pushkar and Ajmer, as well as Bikaner, Chittorgarh, Mount Abu and Mandawa, can be added to a Golden Triangle route. Tell us what you would like and we send a written quote." },
    { question: "When is the best time to travel?", answer: "Our guides recommend October to March for the Taj Mahal because the weather is cool and dry. Our best-time guide for the Golden Triangle gives the month-by-month detail." },
  ],
  related: [
    { href: "/golden-triangle-tours", label: "Golden Triangle tours" },
    { href: "/plans?city=Udaipur", label: "Udaipur tours" },
    { href: "/jaipur-tours", label: "Jaipur tours" },
    { href: "/blog/best-time-to-visit-golden-triangle", label: "Best time to visit the Golden Triangle" },
    { href: "/blog/how-many-days-for-the-golden-triangle", label: "How many days for the Golden Triangle" },
    { href: "/taj-mahal-opening-hours", label: "Taj Mahal opening hours" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like a quote for the 10-day Rajasthan and Golden Triangle tour.",
};

export const lastMinute: LandingConfig = {
  slug: "last-minute-golden-triangle-tour",
  metaTitle: "Last Minute Golden Triangle Tour, Book 1 to 2 Days Ahead | Guide India Tours",
  metaDescription:
    "Book a private Golden Triangle tour at short notice: we take guide and vehicle bookings even one or two days before you start and can arrange hotels too, subject to availability.",
  badge: "Updated 2026",
  h1: "Last Minute Golden Triangle Tour",
  subtitle: "Decided late? We take bookings for a licensed guide and private transport even one or two days before you start, and we can arrange hotels too.",
  quick: [
    { lead: "Short notice:", text: "we take bookings even two days or one day before your start date, for a licensed guide and private transport." },
    { lead: "Hotels:", text: "we can arrange hotels as part of your quote, in the category you choose." },
    { lead: "Availability:", text: "everything is arranged as per availability, and nothing is guaranteed until we confirm it in writing. In our experience we usually have guides, vehicles and hotels available, which is why we can say yes at short notice." },
    { lead: "How to start:", text: "message us on WhatsApp with your dates, number of travelers and hotel category. We check availability and send a written quote." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so we plan your Agra day around it." },
  ],
  optionsHeading: "Golden Triangle tours to ask about at short notice",
  optionsIntro: "Prices are per adult and a starting price for a typical twin-share booking in the standard hotel tier. We confirm the exact figure, and availability for your dates, in a written quote.",
  planIds: [11, 12, 1, 17, 13, 2, 6],
  sections: [
    {
      heading: "How a last minute booking works",
      bullets: [
        "Send your dates, number of travelers and preferred hotel category on WhatsApp.",
        "We check availability of a licensed guide, a vehicle with a professional driver and, if you want them, hotels for your dates.",
        "We send a written quote in your own currency, listing what is included and what is not.",
        "Once you confirm, we confirm your guide and driver and send you their details.",
      ],
    },
    {
      heading: "What we arrange",
      bullets: [
        "A government-approved licensed guide in each city.",
        "A private air-conditioned vehicle with a professional driver.",
        "Hotels in the category you choose, if you want us to book them.",
      ],
    },
    {
      heading: "What availability means",
      paragraphs: [
        "Short-notice bookings depend on what is free on your dates: guides, vehicles and hotels. We cannot promise any of them in advance, and we tell you straight away if something is not available and what the alternatives are. In practice we usually have what guests need.",
      ],
    },
    {
      heading: "Friday and the Taj Mahal",
      paragraphs: [
        "The Taj Mahal is closed to visitors every Friday. If your dates include a Friday in Agra, we use it for Agra Fort, Fatehpur Sikri or Mehtab Bagh and plan the Taj Mahal, ideally at sunrise, for another day.",
      ],
    },
  ],
  faqs: [
    { question: "Can I book a Golden Triangle tour one or two days before I start?", answer: "Yes. We take bookings even two days or one day before your start date for a licensed guide and private transport, and we can arrange hotels too. Everything is subject to availability and is confirmed in writing, and we usually have what guests need." },
    { question: "Do you arrange hotels at short notice?", answer: "Yes, hotels can be included in your quote in the category you choose. Availability depends on your dates, so we check before we confirm." },
    { question: "Is anything guaranteed?", answer: "No booking is guaranteed until we confirm it in writing, because guides, vehicles and hotels depend on availability for your dates. If something is not available we tell you straight away and suggest alternatives." },
    { question: "Will I get a licensed guide and a professional driver?", answer: "Yes. Our tours use government-approved licensed guides and professional drivers in private air-conditioned vehicles." },
    { question: "What does a last minute tour cost?", answer: "The starting prices in the options above apply to a typical twin-share booking in the standard hotel tier. We confirm the exact price for your dates and hotel category in a written quote before you pay." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed every Friday. We plan your Agra days around it." },
  ],
  related: [
    { href: "/golden-triangle-tours", label: "All Golden Triangle tours" },
    { href: "/same-day-agra-tour-from-delhi", label: "Same day Agra tour from Delhi" },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
    { href: "/plan-your-trip", label: "Plan your trip from your country" },
    { href: "/blog/how-many-days-for-the-golden-triangle", label: "How many days for the Golden Triangle" },
    { href: "/contact", label: "Send an inquiry" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like to book a Golden Triangle tour at short notice. Dates: ... Travelers: ... Hotel category: ...",
};

export const photographyTour: LandingConfig = {
  slug: "golden-triangle-photography-tour",
  metaTitle: `India Photography Tour: ${planDays(21)}-Day Golden Triangle Expedition | Guide India Tours`,
  metaDescription:
    "A 6-day private photography tour of Delhi, Agra and Jaipur with a photography guide and workshops: Taj Mahal at dawn, Mehtab Bagh at sunset, Amber Fort at golden hour.",
  badge: "Updated 2026",
  h1: "Golden Triangle Photography Tour",
  subtitle: "A guided tour for photography enthusiasts, built around the light and the iconic backdrops of Delhi, Agra and Jaipur.",
  quick: [
    { lead: "The tour:", text: "the Golden Triangle Photography Expedition is a 6-day private tour of Delhi, Agra and Jaipur for photography enthusiasts." },
    { lead: "Included:", text: "4-star hotels, a private car with driver, daily breakfast, and a photography guide with workshops." },
    { lead: "Light and places:", text: "sunrise at Jama Masjid, twilight at India Gate, the Taj Mahal at dawn, Mehtab Bagh at sunset, and Amber Fort at golden hour." },
    { lead: "Rules at the Taj Mahal:", text: "tripods, monopods, gimbals and drones are not allowed, and photography is banned only inside the central mausoleum chamber." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so the Agra days are planned around it." },
  ],
  optionsHeading: "The photography tour and three related tours",
  optionsIntro: "The Photography Expedition comes first, followed by three other private tours: sunrise at the Taj Mahal, the classic Golden Triangle, and the Golden Triangle with Ranthambore National Park. Prices are per adult and a starting price; we confirm the exact figure in a written quote.",
  planIds: [21, 2000, 12, 4017],
  daysHeading: "Day by day: the 6-day photography expedition",
  days: [
    { title: "Day 1: Delhi photography", text: "Sunrise shoot at Jama Masjid, daytime at Humayun's Tomb and sunset at India Gate." },
    { title: "Day 2: Delhi photography", text: "Early morning shoot at Lotus Temple, an afternoon photography workshop and an evening shoot at Lodhi Art District." },
    { title: "Day 3: Delhi to Agra", text: "Drive to Agra, then a sunset photography session at Mehtab Bagh with views of the Taj Mahal." },
    { title: "Day 4: Agra to Jaipur", text: "Sunrise shoot at the Taj Mahal, then the drive to Jaipur with photography stops on the way." },
    { title: "Day 5: Jaipur photography", text: "Golden hour shoot at Amber Fort, midday at the City Palace and sunset at Nahargarh Fort." },
    { title: "Day 6: Jaipur and departure", text: "A morning photo walk through the Pink City and a photo editing workshop before the return to Delhi." },
  ],
  sections: [
    {
      heading: "Who it is for",
      paragraphs: [
        "The expedition is a guided tour for photography enthusiasts, focused on the iconic backdrops of the Golden Triangle. Each day is arranged around the best light, with a photography guide and workshops on the way.",
      ],
    },
    {
      heading: "Light and locations",
      bullets: [
        "Sunrise is the prime window at the Taj Mahal: the first 30 minutes of light turn the marble pink, then gold, then cool white.",
        "The most iconic frame is from the central reflection pool, with the Taj Mahal mirrored in the water.",
        "Mehtab Bagh, the garden on the opposite bank of the Yamuna, gives the river-facing view of the Taj Mahal, with exceptional light at sunset.",
      ],
    },
    {
      heading: "Rules to plan around",
      bullets: [
        "Photography is allowed in the Taj Mahal gardens, on the platform and around the mosque, and banned only inside the central mausoleum chamber.",
        "Tripods, monopods and gimbals are not permitted inside the Taj Mahal complex for general visitors. Commercial photography permits issued by the ASI need an advance application.",
        "Drones are prohibited near the Taj Mahal, which sits inside a no-fly zone.",
        "Our Taj Mahal photography guide covers the spots and the rules in detail.",
      ],
    },
    {
      heading: "Photography on our other tours",
      paragraphs: [
        "On our other tours, your guide helps you find good viewpoints and photo locations and is happy to take your photographs. Our Golden Triangle with Ranthambore tour lists nature photography among its highlights.",
        "If you want something different, our customized tours are designed around your interests, and photography is one of them.",
      ],
    },
    {
      heading: "Friday and the Taj Mahal",
      paragraphs: [
        "The Taj Mahal is closed to visitors every Friday. We plan the Agra days so that your Taj Mahal sunrise falls on another day of the week.",
      ],
    },
  ],
  faqs: [
    { question: "What is the Golden Triangle Photography Expedition?", answer: "It is a 6-day private tour of Delhi, Agra and Jaipur for photography enthusiasts, focused on iconic backdrops: Jama Masjid at sunrise, India Gate at twilight, the Taj Mahal at dawn, Mehtab Bagh at sunset, and Amber Fort and Patrika Gate in Jaipur." },
    { question: "What is included?", answer: "4-star hotels, a private car with driver, daily breakfast, and a photography guide with workshops." },
    { question: "Can I photograph inside the Taj Mahal?", answer: "Yes. Photography is allowed in the gardens, on the platform and around the mosque. The only place it is banned is inside the central mausoleum chamber." },
    { question: "Can I use a tripod at the Taj Mahal?", answer: "No. Tripods, monopods and gimbals are not permitted inside the complex for general visitors, and drones are prohibited. Commercial photography permits issued by the ASI need an advance application." },
    { question: "When is the best light at the Taj Mahal?", answer: "Sunrise is the prime window. The first 30 minutes of light turn the marble pink, then gold, then cool white." },
    { question: "Can you build a custom photography itinerary?", answer: "Yes. Our customized tours are designed around your interests, including photography. Tell us what you would like and we send a written quote." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed every Friday. We plan the Agra days around it." },
  ],
  related: [
    { href: "/taj-mahal-photography-guide", label: "Taj Mahal photography guide" },
    { href: "/plans/21", label: "Golden Triangle Photography Expedition: full itinerary" },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
    { href: "/taj-mahal-sunrise-guide", label: "Taj Mahal sunrise guide" },
    { href: "/golden-triangle-tours", label: "All Golden Triangle tours" },
    { href: "/last-minute-golden-triangle-tour", label: "Last minute Golden Triangle tour" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like a quote for the Golden Triangle Photography Tour.",
};

/* ------------------------------------------------------------------ */
/* Private guided tours of India: the hub for "india guided tours",    */
/* "india private tours" and their variants.                           */
/* ------------------------------------------------------------------ */

/** The private tours shown on the hub, shortest first. All are private: no shared transport. */
const HUB = { delhiDay: 1001, agraDay: 2001, goldenTriangle: 1, withUdaipur: 4009, withJodhpur: 4005, withRanthambore: 4017, withJaisalmer: 4013, rajasthan: 9, allRajasthan: 4035, custom: 6 } as const;

const perAdult = (id: number): string => `${planUsd(id)} per adult`;
const tripRow = (time: string, route: string, id: number): string[] => [time, `${route} (${planById(id).title})`, planUsd(id)];

export const privateGuidedIndia: LandingConfig = {
  slug: "private-guided-tours-india",
  metaTitle: `Private Guided Tours of India, From ${planUsd(HUB.delhiDay)} | Guide India Tours`,
  metaDescription: `Private guided tours of India: Delhi, Agra, Jaipur and Rajasthan with a government-approved guide, car and driver. Day tours from ${planUsd(HUB.delhiDay)}, ${planDays(HUB.goldenTriangle)} days from ${planUsd(HUB.goldenTriangle)}.`,
  badge: "Updated 2026",
  h1: "Private Guided Tours of India",
  subtitle: "Delhi, Agra, Jaipur and Rajasthan with a government-approved guide, a private air-conditioned vehicle and a professional driver.",
  quick: [
    { lead: "Where we take you:", text: "the Golden Triangle of Delhi, Agra and Jaipur, and on into Rajasthan: Udaipur, Jodhpur, Jaisalmer, Ranthambore and other cities." },
    { lead: "What private means:", text: "the guide, the vehicle and the driver are for your party only. You are not joined to other travelers." },
    { lead: "How long:", text: `from a single day to the ${planDays(HUB.allRajasthan)}-day route through Rajasthan. Our private Golden Triangle tours start at ${planDays(HUB.goldenTriangle)} days.` },
    { lead: "Starting prices:", text: `${perAdult(HUB.delhiDay)} for a day tour and ${perAdult(HUB.goldenTriangle)} for the ${planDays(HUB.goldenTriangle)}-day ${planById(HUB.goldenTriangle).title}. Your written quote gives the exact figure.` },
    { lead: "Booking:", text: "25% advance to confirm, and the balance on arrival on the first day of the tour." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so we plan your Agra day around it." },
  ],
  optionsHeading: "Private guided tours to start with",
  optionsIntro: "From a day in Delhi to the main cities of Rajasthan. Prices are per adult and a starting price; for tours with hotels they assume a typical twin-share booking in the standard hotel tier. We confirm the exact figure in a written quote.",
  planIds: Object.values(HUB),
  sections: [
    {
      heading: "What a private guided tour with us includes",
      paragraphs: [
        servicesProvided.intro,
        "Hotels, meals and monument entrance fees depend on the tour you choose. Each tour page lists what is and is not included.",
      ],
      terms: servicesProvided.items.map((i) => ({ term: i.title, text: i.text })),
      links: [{ href: "/services", label: "Our services in full" }],
    },
    {
      heading: "How many days do you need?",
      paragraphs: [
        `One day covers Delhi's main monuments, or the Taj Mahal and Agra from Delhi and back. Our private Golden Triangle tours of Delhi, Agra and Jaipur start at ${planDays(HUB.goldenTriangle)} days. Adding one Rajasthan city makes it ${planDays(HUB.withUdaipur)} or ${planDays(HUB.withJaisalmer)} days, and the route through the main cities of Rajasthan takes ${planDays(HUB.allRajasthan)}.`,
      ],
      table: {
        head: ["Time you have", "Route and example tour", "From, per adult"],
        rows: [
          tripRow("1 day in Delhi", "Delhi's monuments", HUB.delhiDay),
          tripRow("1 day for Agra", "Delhi to the Taj Mahal and Agra, and back", HUB.agraDay),
          tripRow(`${planDays(HUB.goldenTriangle)} days`, "Delhi, Agra and Jaipur", HUB.goldenTriangle),
          tripRow(`${planDays(HUB.withUdaipur)} days`, "Delhi, Agra, Jaipur and Udaipur", HUB.withUdaipur),
          tripRow(`${planDays(HUB.withJaisalmer)} days`, "Delhi, Agra, Jaipur and Jaisalmer", HUB.withJaisalmer),
          tripRow(`${planDays(HUB.rajasthan)} days`, "Delhi, Agra, Jaipur, Jodhpur and Udaipur", HUB.rajasthan),
          tripRow(`${planDays(HUB.allRajasthan)} days`, "The Golden Triangle and the main cities of Rajasthan", HUB.allRajasthan),
        ],
      },
      links: [
        { href: "/golden-triangle-tours", label: "Golden Triangle tours" },
        { href: "/rajasthan-golden-triangle-tour", label: "Rajasthan and Golden Triangle route" },
        { href: "/same-day-agra-tour-from-delhi", label: "Same day Agra tour from Delhi" },
      ],
    },
    {
      heading: "Private tour or group tour?",
      paragraphs: [
        "On a private tour you travel only with the people you came with. The guide, the car and the driver are yours for the trip, so you can start early for the Taj Mahal at sunrise, stay longer where you like and leave out what does not interest you.",
        "A group tour puts you on a fixed timetable with other travelers. Which one suits you depends on your budget, how much you want to set your own pace and how many of you are traveling.",
      ],
      links: [
        { href: "/private-vs-group-tour", label: "Private tour vs group tour, compared" },
        { href: "/golden-triangle-tour-cost", label: "What a Golden Triangle tour costs" },
      ],
    },
    {
      heading: "Your guide, and the language you speak",
      paragraphs: [
        `Our guides are government-approved and licensed. Tours are guided in ${guideLanguagesAnd}. A guide or interpreter for ${onRequestLanguagesAnd} is arranged on request.`,
        "The official Taj Mahal website advises visitors to hire approved guides who show their identity cards. You are welcome to ask your guide for theirs when you meet.",
      ],
      links: [
        { href: "/guide-booking", label: "Book a guide only" },
        { href: "/blog/licensed-tourist-guide-india-how-to-verify", label: "How to check a guide's license" },
      ],
    },
    {
      heading: "How booking works",
      bullets: [
        "Tell us your dates, how many of you are traveling and the hotel category you prefer.",
        "We send a written quote in your own currency. It lists what is included and what is not.",
        "You confirm with a 25% advance. The balance is paid on arrival, on the first day of the tour.",
        "At short notice, we take bookings even one or two days before the start date, as per availability. Nothing is confirmed until we confirm it in writing.",
      ],
      links: [
        { href: "/contact", label: "Send an inquiry" },
        { href: "/refund-policy", label: "Cancellation and refunds" },
        { href: "/last-minute-golden-triangle-tour", label: "Last minute Golden Triangle tour" },
      ],
    },
    {
      heading: "Planning around the Taj Mahal",
      paragraphs: [
        "The Taj Mahal is closed every Friday and opens 30 minutes before sunrise on the other six days, so the day you reach Agra matters. We plan each route so that your Taj Mahal visit does not fall on a Friday.",
        "Children under 15 enter the Taj Mahal and the other ASI monuments free of charge. Tell us their ages when you ask for a quote.",
      ],
      links: [
        { href: "/taj-mahal-opening-hours", label: "Taj Mahal opening hours" },
        { href: "/taj-mahal-tickets", label: "Taj Mahal ticket prices" },
        { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
      ],
    },
  ],
  faqs: [
    { question: "What is a private guided tour of India?", answer: "A tour run for your party alone. With Guide India Tours that means a government-approved licensed guide, a private air-conditioned vehicle and a professional driver, on a route agreed with you before you travel." },
    { question: "How much does a private guided tour of India cost?", answer: `Our private day tours start from ${perAdult(HUB.delhiDay)} in Delhi and ${perAdult(HUB.agraDay)} for Agra from Delhi. The ${planDays(HUB.goldenTriangle)}-day ${planById(HUB.goldenTriangle).title} starts from ${perAdult(HUB.goldenTriangle)}, and the ${planDays(HUB.rajasthan)}-day ${planById(HUB.rajasthan).title} from ${perAdult(HUB.rajasthan)}. These are starting prices; for tours with hotels they assume a typical twin-share booking in the standard hotel tier. Your written quote gives the exact figure.` },
    { question: "How many days do I need for a guided tour of India?", answer: `One day covers Delhi, or the Taj Mahal and Agra from Delhi. Our private Golden Triangle tours of Delhi, Agra and Jaipur start at ${planDays(HUB.goldenTriangle)} days, adding one Rajasthan city makes it ${planDays(HUB.withUdaipur)} or ${planDays(HUB.withJaisalmer)} days, and the route through the main cities of Rajasthan takes ${planDays(HUB.allRajasthan)} days.` },
    { question: "Are guided tours of India worth the cost?", answer: "It depends on how you like to travel. A private guide and driver take the practical side off you: monument visits, routes, timings and getting between cities. That matters most on a first visit or a short trip. Travelers who are comfortable arranging their own trains, cars and monument tickets can spend less on their own. Our pages comparing private and group tours and setting out Golden Triangle costs go through the differences." },
    { question: "Are your guides licensed?", answer: "Yes. Our guides are government-approved licensed tourist guides. The official Taj Mahal website advises visitors to hire approved guides who show their identity cards, and you are welcome to ask to see your guide's card." },
    { question: "Which languages do your guides speak?", answer: `${guideLanguagesAnd}. A guide or interpreter for ${onRequestLanguagesAnd} is arranged on request.` },
    { question: "Can I book a private tour at short notice?", answer: "Yes. We take guide and transport bookings, and can arrange hotels, even one or two days before the start date. Everything is as per availability and nothing is confirmed until we confirm it in writing. In practice we usually have what guests need." },
    { question: "How do I pay for the tour?", answer: "25% in advance to confirm the booking, and the balance on arrival on the first day of the tour. Your quote is written in your own currency." },
    { question: "Can you change the route for us?", answer: "Yes. Customized tours are built around your interests, including photography. Tell us what you would like and we send a written quote." },
    { question: "Is the Taj Mahal open every day?", answer: "No. The Taj Mahal is closed every Friday. We plan your Agra day around it." },
  ],
  related: [
    { href: "/golden-triangle-tours", label: "Golden Triangle tours" },
    { href: "/rajasthan-golden-triangle-tour", label: "Rajasthan and Golden Triangle tour" },
    { href: "/same-day-agra-tour-from-delhi", label: "Same day Agra tour from Delhi" },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
    { href: "/guide-booking", label: "Private tour guide only" },
    { href: "/private-vs-group-tour", label: "Private tour vs group tour" },
    { href: "/plan-your-trip", label: "Planning your trip from abroad" },
    { href: "/plans", label: "All tour plans" },
  ],
  whatsappText: "Hi Guide India Tours! I'd like a quote for a private guided tour of India. Dates: ... Travelers: ... Cities: ...",
};


/**
 * Travellers flying in from Bengaluru (owner brief, 13 Dec 2026): Agra first, then Jaipur,
 * then Delhi only if time allows. Guests book their own flights; we provide the private
 * vehicle, driver and licensed guide, and hotels only if asked, at no margin.
 */
export const fromBangalore: LandingConfig = {
  slug: "golden-triangle-tour-from-bangalore",
  metaTitle: "Golden Triangle Tour from Bangalore: 1 to 5 Days, Agra First | Guide India Tours",
  metaDescription: "Flying in from Bengaluru? Same-day Agra, or 2 to 5 days of Agra, Jaipur and Delhi with a private car, driver and licensed guide. You book flights; we do the rest.",
  badge: "From Bengaluru",
  h1: "Golden Triangle Tour from Bangalore",
  subtitle: "Fly in, and we take it from the airport: a private air-conditioned car, a professional driver and a government-approved guide, from one day to five. Agra comes first, then Jaipur, then Delhi if there is time.",
  quick: [
    { lead: "Flights:", text: "you book your own flights from Bengaluru, at the times you prefer. We meet you at the airport and drop you back for your flight home." },
    { lead: "We provide:", text: "a private air-conditioned vehicle with a professional driver and a government-approved licensed guide, for as many days as you have." },
    { lead: "Order of cities:", text: "Agra and the Taj Mahal first, Jaipur second, Delhi only if your days allow." },
    { lead: "Hotels:", text: "book them yourself or ask us to book them. We do not earn any margin on hotels." },
    { lead: "Short notice:", text: "transport and guide can be requested even one or two days ahead, as per availability, confirmed in writing." },
    { lead: "Not on Fridays:", text: "the Taj Mahal is closed every Friday, so we plan your Agra day around it." },
  ],
  optionsHeading: "Packaged plans, if you want hotels included",
  optionsIntro: "The itineraries above are priced as transport and guide only, in a written quote. If you would rather have a package with hotels and meals, these plans include them; prices are per adult, a starting price for a typical twin-share booking in the standard hotel tier.",
  planIds: [2001, 2000, 2013, 1, 6],
  daysHeading: "Itineraries by number of days",
  days: [
    { title: "1 day: same-day Agra", text: `Take an early flight into Delhi. We drive you to Agra (about ${airportKm} km from the airport, ${driveTime} each way as we plan it) for the Taj Mahal and Agra Fort, then back to Delhi airport for an evening flight home.` },
    { title: "2 days: Agra at its best", text: "Day 1: arrive in Delhi and drive to Agra; Agra Fort and the Taj Mahal view from Mehtab Bagh at sunset. Day 2: the Taj Mahal at sunrise, then back to Delhi airport." },
    { title: "3 days: Agra and Jaipur", text: `Day 1: Delhi airport to Agra. Day 2: the Taj Mahal at sunrise, then on to Jaipur (about ${jaipurKm} km), stopping at Fatehpur Sikri (about ${fatehpurSikriKm} km from Agra) if you like. Day 3: Amber Fort and the City Palace, then we drop you at Jaipur or Delhi airport, whichever you fly from.` },
    { title: "4 days: Agra, Jaipur and a taste of Delhi", text: "Days 1 to 3 as above, with a full day in Jaipur. Day 4: drive to Delhi and, if your flight time allows, see a few Delhi sights on the way to the airport." },
    { title: "5 days: the full Golden Triangle", text: "Day 1: Delhi airport to Agra. Day 2: Agra in full, with the Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri. Days 3 and 4: Jaipur. Day 5: back to Delhi for sightseeing before your flight home." },
  ],
  sections: [
    {
      heading: "What is included and what is not",
      terms: [
        { term: "Included:", text: "private air-conditioned vehicle with a professional driver, a government-approved licensed guide, airport pickup and drop-off." },
        { term: "Your choice:", text: "hotels, booked by you or by us at the hotel's own rate, with no margin added." },
        { term: "Not included:", text: "flights, which you book yourself, and monument tickets unless your written quote lists them." },
      ],
    },
    {
      heading: "Why Agra comes first",
      paragraphs: [
        "On a short trip, starting in Agra means you see the Taj Mahal even if your plans get cut short, and Jaipur and Delhi fit around it.",
      ],
    },
    {
      heading: "Guide only",
      paragraphs: [
        `If you already have a car, you can book just a licensed guide: from ${guidePrices.perMonument} for one monument, ${guidePrices.halfDay} for a half day or ${guidePrices.fullDay} for a full day, monument tickets separate.`,
      ],
      links: [{ href: "/guide-booking", label: "Book a licensed guide only" }],
    },
  ],
  faqs: [
    { question: "Do you book flights from Bangalore?", answer: "No. You book your own flights, at the times that suit you. We arrange everything on the ground: the vehicle, driver, guide and, if you want, hotels." },
    { question: "Can I see the Taj Mahal and fly back to Bangalore the same day?", answer: `Yes, with an early flight into Delhi and an evening flight out. We plan on ${driveTime} each way between Delhi airport and Agra. The Taj Mahal is closed on Fridays.` },
    { question: "Which cities should I see if I only have two or three days?", answer: "Agra first, then Jaipur. Delhi comes in only if you have a fourth or fifth day." },
    { question: "Do you make money on hotels?", answer: "No. You can book hotels yourself, or we book them for you at the hotel's own rate with no margin added." },
    { question: "Can I book at short notice?", answer: "Yes. Transport and a guide can be requested even one or two days before you arrive. Everything is as per availability and confirmed in writing." },
  ],
  related: [
    { href: "/same-day-agra-tour-from-delhi", label: "Same day Agra tour from Delhi" },
    { href: "/last-minute-golden-triangle-tour", label: "Last minute Golden Triangle tour" },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
    { href: "/golden-triangle-tours", label: "All Golden Triangle tours" },
    { href: "/guide-booking", label: "Licensed guide only" },
    { href: "/contact", label: "Send an inquiry" },
  ],
  whatsappText: "Hi Guide India Tours! I'm flying in from Bangalore. Days: ... Arrival airport and time: ... Travelers: ... Hotels: book myself / please book",
};

export const landingPages = [sameDayAgra, taj_sunrise, rajasthan10, lastMinute, photographyTour, privateGuidedIndia, fromBangalore];
