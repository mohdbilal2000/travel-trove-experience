import { airportKm, centralKm, driveTime, toMiles } from "@/data/delhiAgraRoute";

export interface FaqEntry {
    id: string;
    question: string;
    /** Concise, self-contained answer (2–4 sentences) — quotable by search and AI engines. */
    answer: string;
    /** Optional dedicated guide/blog page that answers the question in depth. */
    guide?: { href: string; label: string };
}

export interface FaqCategory {
    id: string;
    title: string;
    blurb: string;
    entries: FaqEntry[];
}

export const FAQ_LAST_UPDATED = "2026-12-10";

// Fact-based FAQs only. Prices, hours and refund windows either quote figures
// already published on dedicated pages or point to them — nothing invented.
export const faqCategories: FaqCategory[] = [
    {
        id: "popular-questions",
        title: "Popular Search Questions",
        blurb: "The questions travelers type into Google and ask AI assistants before an India trip — answered directly, each with a full guide.",
        entries: [
            {
                id: "delhi-to-agra-distance",
                question: "How far is Agra from Delhi, and how long does it take?",
                answer: `Agra is about ${centralKm} km (${toMiles(centralKm)} miles) from central Delhi by the Yamuna Expressway, and about ${airportKm} km from Delhi airport. By private car we plan on ${driveTime} door to door. By train, the Gatimaan Express was timetabled at 1 hour 40 minutes (08:10 to 09:50) from Hazrat Nizamuddin to Agra Cantt when it launched in 2016; check today's times on IRCTC.`,
                guide: { href: "/blog/delhi-to-agra-distance-and-travel-time", label: "Delhi to Agra: distance, drive time and train options" },
            },
            {
                id: "how-many-days",
                question: "How many days do you need for the Golden Triangle?",
                answer: "Four days is the realistic minimum to see Delhi, Agra and Jaipur without rushing; five to seven days lets you add a Taj Mahal sunrise, Fatehpur Sikri and a slower pace. If you only have one day, a same-day Agra tour from Delhi is possible, but the full triangle in under four days means skipping sights.",
                guide: { href: "/blog/how-many-days-for-the-golden-triangle", label: "How many days for the Golden Triangle (with sample itineraries)" },
            },
            {
                id: "how-many-days-agra",
                question: "How many days do you need in Agra?",
                answer: "One day covers the Taj Mahal and Agra Fort, and our same-day tours from Delhi also list Fatehpur Sikri and Itimad-ud-Daulah. One night in Agra lets you see the Taj Mahal at sunrise without a night drive from Delhi. Two nights leave room for Fatehpur Sikri, the craft markets and the marble inlay workshops at an easier pace. The Taj Mahal is closed every Friday, so count your days around that.",
                guide: { href: "/agra-tours", label: "Agra tours: one day, one night or two" },
            },
            {
                id: "is-it-safe",
                question: "Is the Golden Triangle safe for tourists and solo female travelers?",
                answer: "No tour company can promise safety, and we do not. The US State Department rates India Level 2, \"Exercise increased caution\", because of crime and terrorism, and says violent crimes, including sexual assault, happen at tourist sites. The UK and Canada advise against travel to Jammu and Kashmir and the strip within 10 km of the Pakistan border, and against non-essential travel to Manipur; neither names Delhi, Agra or Jaipur as an area to avoid, though Canada asks women to be particularly vigilant in Delhi. We read these advisories on 10 December 2026; read your own government's before you book.",
                guide: { href: "/blog/is-the-golden-triangle-safe-for-tourists", label: "Safety in Delhi, Agra and Jaipur: what the US, UK and Canadian advisories say" },
            },
            {
                id: "india-visa",
                question: "Do I need a visa to visit India?",
                answer: "Almost all foreign nationals need a visa, and most can apply for an Indian e-Visa online at indianvisaonline.gov.in. The e-Tourist Visa is offered in 30-day, 1-year and 5-year versions; apply at least four days before you fly, and carry a printout of the approval to show at immigration.",
                guide: { href: "/blog/india-e-visa-guide-for-tourists", label: "India e-Visa guide: how to apply, timing and what to carry" },
            },
            {
                id: "tipping",
                question: "How much should I tip my guide and driver in India?",
                answer: "Tipping is customary but never compulsory. As a guideline, travelers commonly tip a guide ₹500–1,000 per day and a driver ₹300–500 per day on a multi-day tour, handed over in cash on the last day. Restaurants that do not add a service charge usually receive 5–10%.",
                guide: { href: "/blog/tipping-in-india-guide-and-driver", label: "Tipping in India: guides, drivers, hotels and restaurants" },
            },
            {
                id: "cash-or-card",
                question: "Can I use credit cards in India, or do I need cash?",
                answer: "Cards work at hotels, larger restaurants and shops, but you still need cash for auto-rickshaws, small vendors, monument gate counters and tips. Withdraw rupees from bank ATMs after you land rather than exchanging large sums abroad — the rupee is a closed currency and airport exchange rates are poor.",
                guide: { href: "/blog/cash-cards-and-atms-in-india", label: "Cash, cards and ATMs in India: what actually works" },
            },
            {
                id: "uber-in-agra",
                question: "Is Uber available in Agra? How do I get around the city?",
                answer: "Yes, Uber and Ola both operate in Agra, alongside auto-rickshaws and cycle rickshaws. Note that no gasoline or diesel vehicles are allowed within about 500 meters of the Taj Mahal, so the last stretch to any gate is on foot, by electric golf cart or by e-rickshaw regardless of how you arrive.",
                guide: { href: "/blog/getting-around-agra-taxis-uber-and-autos", label: "Getting around Agra: Uber, autos, the Taj no-vehicle zone" },
            },
            {
                id: "what-to-pack",
                question: "What should I pack for a Golden Triangle trip?",
                answer: "Light, modest layers (shoulders and knees covered for temples and mosques), comfortable closed shoes, a scarf, sunscreen, a Type C/D/M power adapter, a small day bag that will pass monument security, and a light jacket for cool winter mornings. Leave drones and tripods at home — they are not allowed inside the Taj Mahal.",
                guide: { href: "/blog/what-to-pack-for-the-golden-triangle", label: "What to pack for Delhi, Agra and Jaipur, season by season" },
            },
            {
                id: "taj-closed-friday",
                question: "Is the Taj Mahal closed on Fridays?",
                answer: "Yes. The Taj Mahal is closed to visitors all day every Friday so the mosque inside the complex can be used for prayers. It stays open on Indian public holidays; Friday is the only weekly closure, so plan your Agra day around it.",
                guide: { href: "/taj-mahal-opening-hours", label: "Taj Mahal opening hours and closures" },
            },
            {
                id: "taj-ticket-price",
                question: "How much is a Taj Mahal ticket for foreigners?",
                answer: "Foreign visitors pay ₹1,100 for entry to the complex plus ₹200 for the main mausoleum, a total of ₹1,300 per adult. Children under 15 enter free. Prices are set by the Archaeological Survey of India and can change, so verify on the official portal before you travel.",
                guide: { href: "/taj-mahal-tickets", label: "Taj Mahal tickets: every visitor category" },
            },
            {
                id: "taj-sunrise-time",
                question: "What time does the Taj Mahal open for sunrise?",
                answer: "The gates open 30 minutes before sunrise: about 6:35 AM in January and about 4:55 AM in June. Ticket counters at the gates open one hour before sunrise, and tickets can be bought online in advance. The Taj Mahal is closed on Fridays.",
                guide: { href: "/taj-mahal-sunrise-guide", label: "Taj Mahal sunrise guide" },
            },
            {
                id: "taj-dress-code",
                question: "Is there a dress code for the Taj Mahal?",
                answer: "No formal dress code is enforced, but modest clothing with shoulders and knees covered is recommended. Shoes are removed or covered with the free disposable covers on the marble platform, and large bags, food, tripods and drones are not allowed inside.",
                guide: { href: "/taj-mahal-dress-code", label: "Taj Mahal dress code and banned items" },
            },
        ],
    },
    {
        id: "booking",
        title: "Booking & Reservations",
        blurb: "How to book, how far ahead, and what confirms your dates.",
        entries: [
            {
                id: "how-to-book",
                question: "How do I book a tour with Guide India Tours?",
                answer: "Choose a tour plan and use the booking button to start a WhatsApp chat with our team, fill in the contact form for a custom quote, or call +91 94100 00991. Booking is direct with the team that runs your tour — no third-party markup.",
            },
            {
                id: "how-far-ahead",
                question: "How far in advance should I book?",
                answer: "For the best choice of hotels and guides, book 2–4 months ahead for the October–March peak season. Shorter notice is usually fine outside peak months, and same-day Agra tours can often be arranged with a few days' notice.",
            },
            {
                id: "deposit",
                question: "How much deposit is required to confirm a booking?",
                answer: "A 25% advance confirms your booking. The balance is paid on arrival, on the first day of your tour.",
            },
            {
                id: "direct-vs-marketplace",
                question: "How is booking direct different from Viator or GetYourGuide?",
                answer: "Booking directly means no marketplace commission built into your price, a WhatsApp line to the people actually running your tour, and a fully customizable private itinerary instead of a fixed product listing.",
            },
        ],
    },
    {
        id: "pricing",
        title: "Pricing & Payments",
        blurb: "Every tour is priced as a custom quote — here is how that works.",
        entries: [
            {
                id: "tour-cost",
                question: "How much does a Golden Triangle tour cost?",
                answer: "Prices depend on the number of days, hotel category, group size and season, so every tour is quoted individually — all-inclusive, private, with no hidden fees. Message us on WhatsApp with your dates and group size for a free quote within 2 hours.",
            },
            {
                id: "payment-methods",
                question: "What payment methods and currencies do you accept?",
                answer: "We accept USD, EUR, GBP and INR by credit or debit card, bank transfer or UPI. Your written quote confirms the currency and accepted methods before you pay anything.",
            },
            {
                id: "refund-policy",
                question: "What is your cancellation and refund policy?",
                answer: "Refunds are tiered by how far ahead you cancel: 85% back at 60+ days before the tour, 60% at 30–59 days, 40% at 15–29 days, 20% at 7–14 days, and no refund inside 7 days or for no-shows. Full terms are on the Refund Policy page.",
                guide: { href: "/refund-policy", label: "Read the full refund policy" },
            },
        ],
    },
    {
        id: "guides",
        title: "Guides & Languages",
        blurb: "Who will be showing you around.",
        entries: [
            {
                id: "licensed-guides",
                question: "Are your guides government-approved and licensed?",
                answer: "Yes. We work only with government-approved, licensed guides, including our lead guide Avneesh Dixit, so you get accurate history and a safe, professional experience at every monument.",
                guide: { href: "/about/avneesh-dixit", label: "Meet our lead guide" },
            },
            {
                id: "languages",
                question: "What languages do your guides speak?",
                answer: "English, French, German, Spanish, Italian and Russian, as well as Hindi. Japanese, Chinese, Portuguese, Korean and Malay are on request. Tell us your preferred language when you enquire, so we can confirm a guide for your dates.",
            },
            {
                id: "local-vs-escort",
                question: "Do I get one guide for the whole trip, or a local guide in each city?",
                answer: "Either. Most private tours use a licensed local guide in each city, which keeps you with a genuine specialist at every monument. If you prefer one escort traveling with you throughout, we can arrange that too — the quote states which arrangement you are getting.",
            },
        ],
    },
    {
        id: "safety",
        title: "Safety & Comfort",
        blurb: "What we do so you can relax.",
        entries: [
            {
                id: "solo-female",
                question: "Is a private tour safe for solo female travelers?",
                answer: "No tour makes a trip risk-free, and official advice to women is direct. Canada's travel advice says foreign women are often the target of unwanted attention and tells them to avoid travelling alone, particularly at night; the UK's says female travellers often experience verbal and physical harassment. A private tour changes some of the logistics those pages warn about: on our tours a government-approved licensed guide accompanies you at the monuments and a professional driver takes you between them in a private vehicle, so you are not hailing taxis on the street or finding your own way between sights. Tell us before you book what would make you more comfortable.",
                guide: { href: "/blog/is-the-golden-triangle-safe-for-tourists", label: "What official advisories say, and what a private tour changes" },
            },
            {
                id: "vehicle-hygiene",
                question: "What is your health and safety policy?",
                answer: "Vehicles are cleaned daily, sealed bottled water is provided, and our guides and drivers follow current local safety guidance. Tell us about allergies or medical needs when booking and we will plan around them.",
            },
            {
                id: "mobility",
                question: "Can you accommodate travelers with mobility needs?",
                answer: "Yes. Because every tour is private, we can choose a suitable vehicle, adjust the pace and re-order monuments to limit walking. Share your requirements when you enquire and we will plan accordingly — wheelchairs are available at the Taj Mahal, for example.",
            },
        ],
    },
    {
        id: "itinerary",
        title: "Tour Customization & Logistics",
        blurb: "Pickups, routes and changing the plan.",
        entries: [
            {
                id: "customize",
                question: "Can I customize the Golden Triangle itinerary?",
                answer: "Absolutely — tailor-made tours are what we do. Add days in any city, extend to Udaipur, Ranthambore or Varanasi, or focus on photography, food or architecture. Every plan on this site is a starting point, not a fixed product.",
            },
            {
                id: "airport-pickup",
                question: "Do you provide airport and hotel pickup?",
                answer: "Yes. Every tour includes private pickup and drop-off in an air-conditioned vehicle, available around the clock, including Delhi airport arrivals at any hour and hotel pickups in Delhi, Agra and Jaipur.",
            },
            {
                id: "best-time",
                question: "When is the best time to visit Agra and the Taj Mahal?",
                answer: "October to March brings the most comfortable weather; visiting the Taj Mahal at sunrise gives the softest light and the smallest crowds. Tours run year-round — summer visits simply start earlier and rest through the midday heat.",
                guide: { href: "/taj-mahal-best-time-to-visit", label: "Best time to visit the Taj Mahal" },
            },
            {
                id: "hotels-own",
                question: "Can I book my own hotels and only use you for the car and guide?",
                answer: "Yes. Many travelers book their own hotels and take a guide-and-car package from us, or a guide-only service in a single city. Tell us what you already have arranged and we will quote just the parts you need.",
                guide: { href: "/guide-booking", label: "Book a guide only" },
            },
        ],
    },
];

export const allFaqs: FaqEntry[] = faqCategories.flatMap((c) => c.entries);
