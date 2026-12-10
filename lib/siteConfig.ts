/**
 * Single source of truth for the business's identity (NAP), URLs and social
 * profiles. Import this instead of re-typing literals — it prevents the
 * phone/address/rating drift that fragments SEO and confuses AI answer engines.
 *
 * The business has TWO distinct public numbers (matching its Google Business
 * Profile) — a voice number and a WhatsApp number. They are intentionally
 * different; do NOT merge them.
 */

export const siteConfig = {
  name: "Guide India Tours",
  legalName: "Guide India Tours",
  alternateName: "Golden Triangle Tours Specialist",
  slogan: "Experience India's Golden Triangle with Expert Guides",
  description:
    "Private Golden Triangle tours of Delhi, Agra and Jaipur, run from Agra since 2004: government-approved licensed guides, private air-conditioned cars and written quotes.",
  foundingDate: "2004",
  foundingYear: 2004,

  // Canonical production origin (www is canonical; apex 308-redirects to www).
  url: "https://www.guideindiatours.com",
  ogImage: "/images/og-default.jpg",
  logo: "https://www.guideindiatours.com/logo.png",

  // ── Contact ──────────────────────────────────────────────────────────────
  // CALL (voice) number — tel: links and "Call" CTAs. Google lists this for calls.
  phoneE164: "+919410000991",
  phoneDisplay: "+91 94100 00991",
  telHref: "tel:+919410000991",
  // WhatsApp (chat / booking) number — wa.me links only.
  whatsappE164: "+918979810991",
  whatsappDisplay: "+91 89798 10991",
  whatsapp: "918979810991",
  whatsappHref: "https://wa.me/918979810991",
  email: "info@guideindiatours.com",
  mailtoHref: "mailto:info@guideindiatours.com",

  // ── Address / geo (matches the Google Business Profile exactly) ───────────
  address: {
    street: "31A/110, Shamsabad Road, Jangjeet Nagar, Rajpur",
    locality: "Agra",
    region: "Uttar Pradesh",
    postalCode: "282001",
    country: "IN",
  },
  // Office pin from the Google Business Profile listing (not the Taj Mahal).
  geo: { latitude: "27.1495248", longitude: "78.0359601" },

  // ── Reputation (keep in sync with the Google Business Profile) ────────────
  // `checked` is the day these figures were last read off the Google Business Profile (ISO).
  // Run `node marketing/scripts/gbp-check.mjs` to compare these with the live listing.
  rating: { value: "4.9", count: "442", best: "5", checked: "2026-12-02" },
  // Company-supplied marketing figure (not independently verifiable from the GBP).
  stats: { travellersGuided: "15,000+" },

  /** Date the prices and practical information on the site were last reviewed (ISO). */
  contentUpdated: "2026-12-10",

  // Guide languages we can normally provide, and those arranged on request (marketing/facts.md).
  languages: ["English", "Hindi", "French", "German", "Spanish", "Italian", "Russian"],
  languagesOnRequest: ["Japanese", "Chinese", "Portuguese", "Korean", "Malay"],

  // ── Social / sameAs ──────────────────────────────────────────────────────
  social: {
    // Stable link to the Google Business Profile place (cid from the Maps listing).
    googleMaps: "https://maps.google.com/?cid=15062716171727990652",
    // Google's place ID for the same listing; the links below are built from it.
    googlePlaceId: "ChIJQZT0y0FxdDkRfO9gcI2ECdE",
    // The listing's reviews, and the form a guest uses to leave one.
    googleReviews: "https://search.google.com/local/reviews?placeid=ChIJQZT0y0FxdDkRfO9gcI2ECdE&q=Guide+India+Tours&hl=en",
    googleWriteReview: "https://search.google.com/local/writereview?placeid=ChIJQZT0y0FxdDkRfO9gcI2ECdE",
    // The same listing as an embeddable map (no API key needed).
    googleMapsEmbed: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s15062716171727990652",
    // Directions that end at the listing itself, not just at its coordinates.
    googleDirections: "https://www.google.com/maps/dir/?api=1&destination=Guide+India+Tours%2C+Agra&destination_place_id=ChIJQZT0y0FxdDkRfO9gcI2ECdE",
    tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g297683-d34039575-Reviews-Guide_India_Tours-Agra_Agra_District_Uttar_Pradesh.html",
    trustpilot: "https://www.trustpilot.com/review/guideindiatours.com",
  },
} as const;

/** Absolute URL helper. */
export const absoluteUrl = (path = "/"): string =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Whole years in business, derived from the founding year so badges never go stale. */
export const yearsInBusiness = (now: Date = new Date()): number =>
  now.getFullYear() - siteConfig.foundingYear;

/** The GBP review count rounded down to the nearest hundred ("400+") for display copy. */
export const ratingCountDisplay = `${Math.floor(Number(siteConfig.rating.count) / 100) * 100}+`;

/** One-line NAP address for footers and contact blocks. */
export const addressOneLine =
  `${siteConfig.address.street}, ${siteConfig.address.locality} ${siteConfig.address.postalCode}, ${siteConfig.address.region}, India`;

/** The schema.org PostalAddress node — every TravelAgency JSON-LD block uses this. */
export const postalAddressSchema = () => ({
  "@type": "PostalAddress",
  streetAddress: siteConfig.address.street,
  addressLocality: siteConfig.address.locality,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: siteConfig.address.country,
});

export type SiteConfig = typeof siteConfig;
