import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Languages, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import RelatedPages from "@/components/shared/RelatedPages";
import GuideBookingForm from "@/components/guide/GuideBookingForm";
import GuidePriceTable from "@/components/guide/GuidePriceTable";
import { generateFAQSchema } from "@/lib/schemaGenerator";
import { siteConfig } from "@/lib/siteConfig";
import { servicesProvided } from "@/data/servicesProvided";
import { guideBookingFaqs } from "@/data/guideBookingFaqs";
import { guideCities, guideLevels, guidePrices, priceNumber } from "@/data/guidePricing";
import { guideLangs } from "@/data/multilingualGuide";
import { guideLanguagesAnd, guideLanguagesOr } from "@/lib/guideLanguages";

const URL = `${siteConfig.url}/guide-booking`;
/** The day this page's copy was last revised (ISO). */
const PAGE_MODIFIED = "2026-12-10";

const title = `Private Tour Guide in India: Agra, Delhi, Jaipur From ${guidePrices.perMonument}`;
const description = `Book a government-approved private tour guide in India for Agra, Delhi or Jaipur, in ${guideLanguagesOr}. From ${guidePrices.perMonument}.`;

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: URL,
        languages: { en: URL, "x-default": URL },
    },
    openGraph: {
        title,
        description,
        url: URL,
        siteName: siteConfig.name,
        type: "website",
        images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
};

// The four points of the company's standard service list that concern the guide's own work.
const INCLUDED_TITLES: string[] = [
    "Complimentary Drinking Water",
    "Shoe Covers & Battery Shuttle Assistance",
    "Photography Assistance",
    "Smooth & Convenient Sightseeing",
];
const included = servicesProvided.items
    .filter((item) => INCLUDED_TITLES.includes(item.title))
    .map(({ title: itemTitle, text }) => ({ title: itemTitle, text }));

/** English names for the language pages under /guide/<code>. */
const LANGUAGE_NAMES: Record<string, string> = {
    fr: "French",
    es: "Spanish",
    de: "German",
    it: "Italian",
    ru: "Russian",
    ja: "Japanese",
    zh: "Chinese",
    pt: "Portuguese",
    ko: "Korean",
    ms: "Malay",
};
const languagePages = guideLangs
    .filter((l) => LANGUAGE_NAMES[l.code])
    .map((l) => ({ code: l.code, native: l.label, english: LANGUAGE_NAMES[l.code], available: l.guides === "available" }));

const OFFICIAL_TAJ_RULES = "https://www.tajmahal.gov.in/dos-and-donts.aspx";

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Private tour guide in India: Agra, Delhi and Jaipur",
    serviceType: "Private tour guide",
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: guideCities.map((c) => ({ "@type": "City", name: c.city })),
    availableLanguage: siteConfig.languages,
    url: URL,
    description:
        "A government-approved licensed guide for private visits to the Taj Mahal, Agra Fort, the Red Fort, Amber Fort and the other monuments of Agra, Delhi and Jaipur. Requested on WhatsApp, with the final price confirmed in writing.",
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Guide service levels",
        itemListElement: guideLevels.map((level) => ({
            "@type": "Offer",
            name: `${level.name}: ${level.summary}`,
            url: URL,
            priceCurrency: "USD",
            ...(level.halfDay && level.fullDay
                ? {
                      priceSpecification: {
                          "@type": "PriceSpecification",
                          minPrice: priceNumber(level.halfDay),
                          maxPrice: priceNumber(level.fullDay),
                          priceCurrency: "USD",
                      },
                  }
                : { price: priceNumber(level.price) }),
            availability: "https://schema.org/InStock",
        })),
    },
};

const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Private tour guide in India",
    inLanguage: "en",
    dateModified: PAGE_MODIFIED,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${URL}#service` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["main h1", "#quick-answer"] },
    citation: [OFFICIAL_TAJ_RULES],
};

const h2 = "text-3xl md:text-4xl font-display font-bold text-gray-900 mb-5";
const textLink = "text-maroon-600 font-semibold underline decoration-maroon-600/30 underline-offset-4 hover:decoration-maroon-600";
const sourceLink = "underline decoration-gray-300 underline-offset-4 hover:text-maroon-600";

export default function GuideBookingPage() {
    const trust = [
        {
            icon: <Shield className="w-6 h-6" />,
            t: "Licensed guides",
            d: "We arrange government-approved licensed guides. Ask to see the identity card when you meet.",
        },
        {
            icon: <Languages className="w-6 h-6" />,
            t: "Your language",
            d: `${guideLanguagesAnd} guides. Other languages are arranged on request.`,
        },
        {
            icon: <Award className="w-6 h-6" />,
            t: `Since ${siteConfig.foundingDate}`,
            d: `A tour company based in Agra, rated ${siteConfig.rating.value} out of 5 from ${siteConfig.rating.count} Google reviews.`,
        },
    ];

    return (
        <main className="min-h-screen bg-ivory-100">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, webPageSchema, generateFAQSchema(guideBookingFaqs)]) }}
            />

            <GuideBookingForm included={included} />

            <section className="py-14 md:py-20 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-3xl space-y-14 text-lg text-gray-600 leading-relaxed">
                    <div>
                        <h2 className={h2}>Hiring a private tour guide in India</h2>
                        <p id="quick-answer">
                            Guide India Tours is a tour company based in Agra, working since {siteConfig.foundingDate}. We arrange government-approved licensed guides for private visits in Agra, Delhi and Jaipur. A guide at one monument starts at {guidePrices.perMonument}, half a day at {guidePrices.halfDay} and a full day at {guidePrices.fullDay}. Guides work in {guideLanguagesAnd}. You send your date, city and monuments, we confirm availability and the final price on WhatsApp, and nothing is charged on this page.
                        </p>
                    </div>

                    <div id="prices" className="scroll-mt-28">
                        <h2 className={h2}>What a private guide costs</h2>
                        <p className="mb-6">Four service levels, priced in US dollars.</p>
                        <GuidePriceTable label="Guide prices by service level" />
                        <p className="mt-4 text-sm text-gray-500">
                            These are starting rates. The Basic, Standard and Luxury prices are for the guide&rsquo;s service; a private air-conditioned car with a driver, monument tickets and hotels can be added. We confirm the final price for your group, language and date in writing before you book.
                        </p>
                    </div>

                    <div id="cities" className="scroll-mt-28">
                        <h2 className={h2}>Where you can book a guide</h2>
                        <p className="mb-6">
                            Guide bookings cover the three cities of the Golden Triangle. Each city has its own page with more detail.
                        </p>
                        <ul className="space-y-4">
                            {guideCities.map((c) => (
                                <li key={c.key} className="bg-ivory-100 rounded-2xl border border-gray-100 p-5 md:p-6">
                                    <h3 className="text-xl font-display font-bold text-gray-900">
                                        <Link href={c.href} className="hover:text-maroon-600">Tour guide in {c.city}</Link>
                                    </h3>
                                    <p className="text-base mt-1.5">{c.description}</p>
                                    <p className="text-sm text-gray-500 mt-2">{c.monuments.join(" · ")}</p>
                                    <Link href={c.href} className={`${textLink} text-base inline-flex items-center gap-1.5 mt-3`}>
                                        {c.city} guide page <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6">
                            Seeing all three? A <Link href="/golden-triangle-tours" className={textLink}>Golden Triangle tour</Link> puts the guide, the car and the hotels in one written quote.
                        </p>
                    </div>

                    <div id="languages" className="scroll-mt-28">
                        <h2 className={h2}>Guide languages</h2>
                        <p className="mb-5">
                            English is the standard language. Guides in these languages are also available, and each has its own page:
                        </p>
                        <ul className="flex flex-wrap gap-2.5">
                            {languagePages.filter((l) => l.available).map((l) => (
                                <li key={l.code}>
                                    <Link href={`/guide/${l.code}`} hrefLang={l.code} className="inline-flex items-baseline gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-base font-semibold text-gray-800 hover:border-maroon-600/50 hover:text-maroon-600">
                                        {l.english} <span className="text-sm font-normal text-gray-500" lang={l.code}>{l.native}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 mb-5">Arranged on request, so tell us early:</p>
                        <ul className="flex flex-wrap gap-2.5">
                            {languagePages.filter((l) => !l.available).map((l) => (
                                <li key={l.code}>
                                    <Link href={`/guide/${l.code}`} hrefLang={l.code} className="inline-flex items-baseline gap-2 px-4 py-2.5 rounded-xl border border-dashed border-gray-300 bg-white text-base font-semibold text-gray-700 hover:border-maroon-600/50 hover:text-maroon-600">
                                        {l.english} <span className="text-sm font-normal text-gray-500" lang={l.code}>{l.native}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div id="licensed" className="scroll-mt-28">
                        <h2 className={h2}>How to check a guide is licensed</h2>
                        <p className="mb-5">
                            The official Taj Mahal website puts it in one line: &ldquo;Tourists are advised to hire approved guides &amp; photographers who exhibit their identity cards.&rdquo; (<a href={OFFICIAL_TAJ_RULES} rel="noopener" className={sourceLink}>tajmahal.gov.in</a>). That holds for any guide, including ours.
                        </p>
                        <ol className="list-decimal pl-6 space-y-2 mb-5">
                            <li>Ask to hold the identity card.</li>
                            <li>Match the name, and the photo if the card has one, to the person in front of you.</li>
                            <li>Ask which authority issued it.</li>
                        </ol>
                        <p>
                            It is easier to settle this before you travel: book ahead, and ask for the guide&rsquo;s name in writing. Our article on <Link href="/blog/licensed-tourist-guide-india-how-to-verify" className={textLink}>how to check a tour guide&rsquo;s license in India</Link> links the official documents, lists the warning signs at the gates and says who to call.
                        </p>
                    </div>

                    <div id="guide-or-tour" className="scroll-mt-28">
                        <h2 className={h2}>A guide only, or a guide with a car?</h2>
                        <p className="mb-5">
                            A guide-only booking suits travelers who already have a hotel and transport and want someone who knows the monuments. If you would like the driving handled too, a private tour adds an air-conditioned car and a driver, and hotels when you need them.
                        </p>
                        <ul className="space-y-2.5">
                            <li><Link href="/same-day-agra-tour-from-delhi" className={textLink}>Same-day Agra tour from Delhi</Link>: Delhi to the Taj Mahal and back in one day.</li>
                            <li><Link href="/taj-mahal-sunrise-tour" className={textLink}>Taj Mahal sunrise tour</Link>: be at the Taj Mahal as the gates open.</li>
                            <li><Link href="/golden-triangle-tours" className={textLink}>Golden Triangle tours</Link>: Delhi, Agra and Jaipur over several days.</li>
                            <li><Link href="/private-guided-tours-india" className={textLink}>Private guided tours of India</Link>: a guide, a car and a driver for the whole trip.</li>
                            <li><Link href="/plans" className={textLink}>All tour plans</Link> and their starting prices.</li>
                        </ul>
                    </div>

                    <div id="good-to-know" className="scroll-mt-28">
                        <h2 className={h2}>Good to know before you book</h2>
                        <ul className="list-disc pl-6 space-y-2.5">
                            <li>The Taj Mahal is closed every Friday. Check the <Link href="/taj-mahal-opening-hours" className={textLink}>opening hours for your date</Link>.</li>
                            <li>Monument tickets are separate from the Basic, Standard and Luxury guide prices. See <Link href="/taj-mahal-tickets" className={textLink}>Taj Mahal ticket prices</Link>; children under 15 enter free.</li>
                            <li>We take bookings even one or two days ahead, as per availability. Nothing is confirmed until we confirm it in writing.</li>
                            <li>Tipping is your decision. Our <Link href="/blog/tipping-in-india-guide-and-driver" className={textLink}>guide to tipping in India</Link> covers what travelers usually give.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Trust */}
            <section className="py-14 md:py-20 bg-ivory-100 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
                    {trust.map((x) => (
                        <div key={x.t} className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-maroon-600/10 text-maroon-600 flex items-center justify-center flex-shrink-0" aria-hidden="true">{x.icon}</div>
                            <div>
                                <h3 className="font-bold text-gray-900">{x.t}</h3>
                                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{x.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section className="py-14 md:py-20 bg-gray-50 border-t border-gray-100" aria-labelledby="booking-faq">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 id="booking-faq" className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-10 text-center">Questions about booking a guide</h2>
                    <div className="space-y-4">
                        {guideBookingFaqs.map((f) => (
                            <details key={f.question} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <summary className="cursor-pointer list-none px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 text-lg font-bold text-gray-900">
                                    <span>{f.question}</span>
                                    <span className="text-maroon-600 transition-transform group-open:rotate-45 text-2xl leading-none flex-shrink-0" aria-hidden="true">+</span>
                                </summary>
                                <div className="px-6 md:px-8 pb-7 -mt-1 text-gray-600 leading-relaxed">{f.answer}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">Ready with your dates?</h2>
                    <p className="text-white/80 mb-8">
                        Send the city, the date and your language. We reply on WhatsApp with availability and the final price.
                    </p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <a href="#guide-form" className="flex items-center gap-3">Start your guide request <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
                    </Button>
                </div>
            </section>

            <RelatedPages
                title="Explore More"
                pages={[
                    { href: "/plans", title: "View Tour Packages", description: "Private tours with a guide, a car and a driver, from single days to multi-city routes." },
                    { href: "/services", title: "Our Services", description: "What comes with every tour: the ten points of our service standard." },
                    { href: "/reviews", title: "Guest Reviews", description: "What travelers say about their guides and drivers." },
                ]}
            />
        </main>
    );
}
