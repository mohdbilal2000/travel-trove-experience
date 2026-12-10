import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Languages, MapPin, ShieldCheck, Star, Tag, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import GuidePriceTable from "@/components/guide/GuidePriceTable";
import { generateFAQSchema } from "@/lib/schemaGenerator";
import { siteConfig } from "@/lib/siteConfig";
import { lowestPlanUsd } from "@/lib/planLookup";
import { guideLanguages, guideLanguagesAnd, onRequestLanguagesAnd, sentenceList } from "@/lib/guideLanguages";
import { cityGuides, type CityGuide } from "@/data/cityGuides";
import { guideCities, guideLevels, guidePrices, priceNumber, type GuideCity } from "@/data/guidePricing";
import { guideLangs } from "@/data/multilingualGuide";
import { servicesProvided } from "@/data/servicesProvided";

const HUB = `${siteConfig.url}/guide-booking`;
const pageUrl = (c: CityGuide) => `${siteConfig.url}/${c.slug}`;
const cityRecord = (key: GuideCity["key"]) => guideCities.find((x) => x.key === key)!;

// The three single-city levels. The multi-city Golden Triangle level belongs on the hub page.
const cityLevels = guideLevels.filter((l) => l.id !== 16);

// "Straightforward pricing with no hidden charges and no unnecessary stops." (company service standard)
const clearService = servicesProvided.items.find((i) => i.title === "Clear & Transparent Service")!;

/** Metadata for a city guide route. Agra also carries the language pages as hreflang alternates. */
export function cityGuideMetadata(key: GuideCity["key"]): Metadata {
    const c = cityGuides[key];
    const url = pageUrl(c);
    const title = `${c.city} Tour Guide: Private Licensed Guides From ${guidePrices.perMonument}`;
    const description = `Book a government-approved private tour guide in ${c.city} for ${c.metaPlaces}. English and ${guideLanguages.length - 1} more languages. From ${guidePrices.perMonument}.`;
    const image = `${siteConfig.url}${cityRecord(key).image}`;
    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: {
                en: url,
                ...(key === "agra"
                    ? Object.fromEntries(guideLangs.map((l) => [l.hreflang ?? l.code, `${siteConfig.url}/guide/${l.code}`]))
                    : {}),
                "x-default": url,
            },
        },
        openGraph: { title, description, url, siteName: siteConfig.name, type: "website", images: [{ url: image, width: 1200, height: 630 }] },
        twitter: { card: "summary_large_image", title, description },
    };
}

/** "an Agra guide", "a Delhi guide". */
const article = (city: string) => (/^[AEIOU]/i.test(city) ? "an" : "a");

function buildFaqs(c: CityGuide, monuments: string[], toursFrom: string) {
    const a = article(c.city);
    return [
        {
            question: `How much does a private tour guide cost in ${c.city}?`,
            answer: `A licensed guide at one monument in ${c.city} starts at ${guidePrices.perMonument}. One guide for half a day starts at ${guidePrices.halfDay} and for a full day at ${guidePrices.fullDay}. These are starting rates in US dollars for the guide's service, and we confirm the final price in writing before you book. Private ${c.city} tours with a car and driver start from ${toursFrom} per adult.`,
        },
        {
            question: `Are your ${c.city} tour guides licensed?`,
            answer: "Yes. We arrange government-approved licensed guides, and you are welcome to ask to see the guide's identity card when you meet.",
        },
        {
            question: `What does ${a} ${c.city} guide show you?`,
            answer: `You can choose from ${sentenceList(monuments)}. You pick the monuments when you send your request, and we adapt the visit to your interests and pace whenever practical.`,
        },
        {
            question: `What languages do your ${c.city} guides speak?`,
            answer: `Guides work in ${guideLanguagesAnd}. ${onRequestLanguagesAnd} are arranged on request. Tell us your language when you send your dates, and we confirm the guide for it.`,
        },
        ...(c.key === "agra"
            ? [
                  {
                      question: "Can I book a guide just for the Taj Mahal?",
                      answer: `Yes. The Basic level is a licensed guide at one monument, from ${guidePrices.perMonument}. The Taj Mahal is closed every Friday, so choose another day for it.`,
                  },
              ]
            : []),
        {
            question: `Can I book ${a} ${c.city} guide at short notice?`,
            answer: "Often, yes. We take guide bookings even one or two days before the date. Everything is as per availability, and nothing is confirmed until we confirm it to you in writing.",
        },
    ];
}

const sectionHeading = "text-3xl md:text-4xl font-display font-bold text-gray-900";
const textLink = "text-maroon-600 font-semibold underline decoration-maroon-600/30 underline-offset-4 hover:decoration-maroon-600";

function Heading({ children }: { children: ReactNode }) {
    return (
        <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-1 bg-maroon-600 flex-shrink-0" aria-hidden="true" />
            <h2 className={sectionHeading}>{children}</h2>
        </div>
    );
}

export default function CityGuidePage({ cityKey }: { cityKey: GuideCity["key"] }) {
    const c = cityGuides[cityKey];
    const record = cityRecord(cityKey);
    const url = pageUrl(c);
    const toursFrom = lowestPlanUsd(c.tourPlanIds);
    const faqs = buildFaqs(c, record.monuments, toursFrom);
    const bookHref = `/guide-booking?city=${c.key}#guide-form`;

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Private tour guide in ${c.city}`,
        serviceType: "Private tour guide",
        description: `A government-approved licensed guide for ${c.headline}.`,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: { "@type": "City", name: c.city },
        availableLanguage: siteConfig.languages,
        url,
        offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            lowPrice: priceNumber(guidePrices.perMonument),
            highPrice: priceNumber(guidePrices.seniorFullDay),
            offerCount: cityLevels.length,
            availability: "https://schema.org/InStock",
            url: HUB,
        },
    };
    const webPageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${c.city} tour guide`,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${url}#service` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["main h1", "#quick-answer"] },
    };

    const features = [
        { icon: ShieldCheck, title: "Government-approved guides", text: "We arrange licensed guides. Ask to see the identity card when you meet." },
        { icon: Languages, title: "Your language", text: `${guideLanguagesAnd}.` },
        { icon: Star, title: `${siteConfig.rating.value} out of 5 on Google`, text: `From ${siteConfig.rating.count} Google reviews. A tour company based in Agra since ${siteConfig.foundingDate}.` },
        { icon: Wallet, title: "Clear pricing", text: clearService.text },
    ];

    return (
        <main className="bg-ivory-100 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, webPageSchema, generateFAQSchema(faqs)]) }} />

            {/* Hero */}
            {/* The height follows the content on small screens, so nothing is clipped under the navbar. */}
            <section className="relative overflow-hidden bg-black flex items-end min-h-[55vh] sm:min-h-[60vh] md:min-h-[70vh] pt-28 md:pt-40 pb-12 md:pb-24">
                <Image src={record.image} alt={record.imageAlt} fill className="object-cover opacity-70" priority sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="relative z-10 w-full">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl">
                            <Breadcrumbs items={[{ label: "Private Tour Guide", href: "/guide-booking" }, { label: c.city }]} className="mb-6 text-white/80" />
                            <Badge className="bg-gold-500 text-gray-900 border-none px-4 py-1.5 font-black uppercase tracking-widest text-xs mb-6">
                                <MapPin className="w-3 h-3 mr-1.5" aria-hidden="true" /> {c.city}, India
                            </Badge>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.0] md:leading-[0.9] tracking-tight">
                                {c.city} Tour <span className="text-gold-500">Guide</span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/85 font-light max-w-2xl mb-8">{c.heroSub}</p>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/85 text-sm">
                                <span className="flex items-center gap-2"><Star className="w-4 h-4 text-gold-500 fill-current" aria-hidden="true" /> {siteConfig.rating.value}/5 on Google</span>
                                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-gold-500" aria-hidden="true" /> Government-approved guides</span>
                                <span className="flex items-center gap-2"><Tag className="w-4 h-4 text-gold-500" aria-hidden="true" /> From {guidePrices.perMonument} per monument</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick answer */}
            <section className="py-14 md:py-16 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <p id="quick-answer" className="text-lg text-gray-600 leading-relaxed">
                        A <strong className="text-gray-900">private {c.city} tour guide</strong> from Guide India Tours is a government-approved licensed guide who takes you through {c.headline}. A guide at one monument starts at <strong className="text-gray-900">{guidePrices.perMonument}</strong>, half a day at {guidePrices.halfDay} and a full day at {guidePrices.fullDay}. Guides work in {guideLanguagesAnd}. We are a tour company based in Agra, working since {siteConfig.foundingDate} and rated {siteConfig.rating.value} out of 5 from {siteConfig.rating.count} Google reviews. Our guides are led by <Link href="/about/avneesh-dixit" className={textLink}>Avneesh Dixit</Link>.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild className="rounded-full px-7 py-6 h-auto font-bold text-sm uppercase tracking-widest bg-maroon-600 hover:bg-maroon-700 text-white max-w-full whitespace-normal text-center">
                            <Link href={bookHref}>Book {article(c.city)} {c.city} guide <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                        </Button>
                        <Button asChild variant="outline" className="rounded-full px-7 py-6 h-auto font-bold text-sm uppercase tracking-widest max-w-full whitespace-normal text-center">
                            <a href="#prices">See prices</a>
                        </Button>
                    </div>
                </div>
            </section>

            {/* What comes with the guide */}
            <section className="py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <Heading>Our <span className="text-maroon-600">{c.city} Guides</span></Heading>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((f) => {
                            const Icon = f.icon;
                            return (
                                <div key={f.title} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                                    <div className="w-11 h-11 rounded-2xl bg-maroon-600/10 flex items-center justify-center mb-4" aria-hidden="true">
                                        <Icon className="w-5 h-5 text-maroon-600" />
                                    </div>
                                    <h3 className="font-bold text-gray-900">{f.title}</h3>
                                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">{f.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* What the guide shows you */}
            <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Heading>What Your <span className="text-maroon-600">Guide</span> Shows You</Heading>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {c.shows.map((item) => (
                            <li key={item} className="flex items-start gap-3 bg-white p-5 rounded-2xl border border-gray-100">
                                <Check className="w-5 h-5 text-maroon-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                <span className="text-base text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Prices */}
            <section id="prices" className="py-16 md:py-20 bg-white border-t border-gray-100 scroll-mt-24">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Heading>{c.city} Guide <span className="text-maroon-600">Prices</span></Heading>
                    <GuidePriceTable levels={cityLevels} label={`Guide prices in ${c.city}`} />
                    <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                        These are starting rates in US dollars for the guide&rsquo;s service. A private air-conditioned car with a driver, monument tickets and hotels can be added. We confirm the final price for your group, language and date in writing before you book.
                    </p>
                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Want the driving handled too? Private <Link href={c.toursHref} className={textLink}>{c.city} tours</Link> with a car and driver start from {toursFrom} per adult for {c.toursFromLabel}. For a whole-trip budget, see <Link href="/golden-triangle-tour-cost" className={textLink}>what a Golden Triangle tour costs</Link>.
                    </p>
                    {c.notes.length > 0 && (
                        <ul className="mt-8 space-y-3 text-lg text-gray-600 leading-relaxed list-disc pl-6">
                            {c.notes.map((n) => (
                                <li key={n.href}>
                                    {n.text} <Link href={n.href} className={textLink}>{n.linkLabel}</Link>.
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>

            {/* Book */}
            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">Book a licensed {c.city} guide</h2>
                    <p className="text-white/80 mb-8">
                        Send your date, language and monuments. We reply on WhatsApp with availability and the final price. No payment is taken on the page.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                            <Link href={bookHref} className="flex items-center gap-3">Start your guide request <ArrowRight className="w-5 h-5" aria-hidden="true" /></Link>
                        </Button>
                        <Link href={c.toursHref} className="text-white font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">
                            See {c.city} tours
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Heading>{c.city} Guide <span className="text-maroon-600">FAQ</span></Heading>
                    <div className="space-y-4">
                        {faqs.map((f) => (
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

            {/* Language pages */}
            <section className="py-12 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <p className="text-gray-600 mb-5">A guide in your language:</p>
                    <ul className="flex flex-wrap items-center justify-center gap-3">
                        {guideLangs.map((l) => (
                            <li key={l.code}>
                                <Link href={`/guide/${l.code}`} hrefLang={l.hreflang ?? l.code} lang={l.htmlLang} className="inline-block px-4 py-2 rounded-full bg-ivory-100 border border-gray-200 hover:border-maroon-600/40 transition-colors text-sm font-semibold text-gray-700">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Cross-links */}
            <section className="py-16 md:py-20 bg-royal-800 text-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-display font-bold mb-10 text-center">More for your <span className="text-gold-500">{c.city}</span> visit</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
                        {c.crossLinks.map((x) => (
                            <Link key={x.href} href={x.href} className="group p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all text-center">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-gold-500 transition-colors">{x.title}</h3>
                                <p className="text-white/70 text-sm">{x.text}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
