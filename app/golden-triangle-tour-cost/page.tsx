import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schemaGenerator';
import { siteConfig } from '@/lib/siteConfig';
import { costFigures, costGroups, costRows, guideOnlyRow } from '@/data/tourCost';
import { ArrowRight, Check, Wallet, Star } from 'lucide-react';

/*
 * Every price on this page is read from data/plans through data/tourCost.ts (guide prices from
 * data/guidePricing.ts). Do not type a company price in this file: add the plan's id to the
 * lists in data/tourCost.ts instead.
 */

const URL = `${siteConfig.url}/golden-triangle-tour-cost`;
const figures = costFigures;
const privateTour = figures.privateGoldenTriangle;

/** siteConfig.contentUpdated is the day the site's prices were last reviewed. */
const reviewedYear = siteConfig.contentUpdated.slice(0, 4);
const reviewedLabel = new Date(`${siteConfig.contentUpdated}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const ratingLine = `Rated ${siteConfig.rating.value} out of 5 from ${siteConfig.rating.count} Google reviews`;

/** Separator for a plan's inclusion lines. The no-break space keeps the dot at the end of a line when the list wraps. */
const DOT = ' · ';

/** "A and B", "A, B and C". */
const listAnd = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
/** Lower-case the first letter for use inside a sentence, leaving words like "English" alone. */
const inSentence = (line: string) => (/^English\b/.test(line) ? line : line.charAt(0).toLowerCase() + line.slice(1));

const privateTourSentence = `Private Golden Triangle tours with Guide India Tours start from ${privateTour.price} per adult for the ${privateTour.title}, ${privateTour.duration}.`;
const sharedPlansSentence = figures.sharedGoldenTriangle.length > 0
    ? `Budget plans without a private car cost less: ${listAnd(figures.sharedGoldenTriangle.map((row) => `the ${row.title} (${row.duration}) from ${row.price}`))}.`
    : '';
const fromPriceSentence = 'These are "from" prices in US dollars per adult, for a typical twin-share booking in the standard hotel tier.';

const title = `Golden Triangle Tour Cost ${reviewedYear}: Private Tours From ${privateTour.price}`;
const description = `Golden Triangle tour prices: private tours from ${privateTour.price} per adult (${privateTour.duration}), day tours from ${figures.dayTour.price}. Each plan's price and what it includes.`;

export const metadata: Metadata = {
    title,
    description,
    keywords: ['golden triangle tour cost', 'how much does a golden triangle tour cost', 'agra tour price', 'taj mahal tour cost', 'india private tour price', 'golden triangle package price'],
    alternates: {
        canonical: URL,
        languages: {
            'en': URL,
            'x-default': URL,
        },
    },
    openGraph: {
        title,
        description,
        url: URL,
        siteName: 'Guide India Tours',
        type: 'article',
        images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
    },
};

type Faq = { question: string; answer: string; link?: { href: string; label: string } };

const faqs: Faq[] = [
    {
        question: 'How much does a Golden Triangle tour cost?',
        answer: [privateTourSentence, sharedPlansSentence, fromPriceSentence, 'Your final price is a written quote.'].filter(Boolean).join(' '),
    },
    {
        question: 'How much is a private Agra and Taj Mahal day tour from Delhi?',
        answer: `The ${figures.agraDay.title} from Delhi starts from ${figures.agraDay.price} per adult, and the sunrise versions start from ${figures.agraSunrise.price} per adult. These plans all list the same basics: ${listAnd(figures.agraDayShared.map(inSentence))}. The Taj Mahal is closed every Friday.`,
        link: { href: '/same-day-agra-tour-from-delhi', label: 'Same-day Agra tours from Delhi' },
    },
    {
        question: 'What is included in the price?',
        answer: 'It depends on the plan, and each plan page lists what is included. The price list on this page shows each plan’s own lines for hotels, transport, guide, entrance fees and meals. Your written quote lists what is and is not included.',
    },
    {
        question: 'Why is the price shown as "from"?',
        answer: 'Each figure is a "from" price in US dollars per adult, for a typical twin-share booking in the standard hotel tier. Your final price is a written quote in your own currency, for your dates, hotels and group.',
    },
    {
        question: 'How do I pay, and what if I cancel?',
        answer: 'You pay a 25% advance to confirm the tour and the balance on arrival on the first day of the tour. The cancellation terms are on our refund policy page.',
        link: { href: '/refund-policy', label: 'Refund policy' },
    },
    {
        question: 'Can I book at short notice?',
        answer: 'Often, yes. We take bookings even one or two days before the start date. Everything is as per availability, and nothing is confirmed until we confirm it in writing.',
        link: { href: '/last-minute-golden-triangle-tour', label: 'Last-minute Golden Triangle tours' },
    },
    {
        question: 'Can I book directly with Guide India Tours?',
        answer: `Yes. Message us on WhatsApp at ${siteConfig.whatsappDisplay} or email ${siteConfig.email} with your dates, hotel preference and group size. You deal with the team that runs the tour, and you get a written quote before you book.`,
    },
];

const priceFactors = [
    'Hotel category. Each row of the price list shows the hotel level that plan is priced with.',
    'Group size. The listed prices assume two adults sharing a room. Your quote is worked out for your group.',
    'Travel dates. We quote for your exact dates.',
    'Trip length and cities. More days or an extra city, such as Udaipur, change the price.',
    'Vehicle. Your quote lists the vehicle options for your group.',
    'Extras. Ask us to add meals, activities or monument tickets that a plan does not list.',
];

const pillButton = 'rounded-full px-6 sm:px-8 py-3.5 h-auto min-h-12 max-w-full whitespace-normal text-center font-bold text-sm uppercase tracking-widest';

export default function TourCostPage() {
    const faqSchema = generateFAQSchema(faqs);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: 'https://www.guideindiatours.com' },
        { name: 'Golden Triangle Tour Cost', url: URL },
    ]);
    const offerSchema = {
        '@context': 'https://schema.org',
        '@type': 'AggregateOffer',
        '@id': `${URL}#offers`,
        'name': 'Guide India Tours: day tours and Golden Triangle tour plans',
        'priceCurrency': 'USD',
        'lowPrice': String(figures.low.priceNumber),
        'highPrice': String(figures.high.priceNumber),
        'offerCount': String(figures.count),
        'availability': 'https://schema.org/InStock',
        'seller': { '@id': 'https://www.guideindiatours.com/#organization' },
        'url': URL,
        'offers': costRows.map((row) => ({
            '@type': 'Offer',
            'name': `${row.title} (${row.duration})`,
            'price': String(row.priceNumber),
            'priceCurrency': 'USD',
            'url': `${siteConfig.url}${row.href}`,
        })),
    };

    return (
        <main className="bg-ivory-100 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />

            {/* Hero */}
            <section className="relative overflow-hidden bg-black">
                <Image src="/images/agra/getty-images-x83xvTdlITo-unsplash.jpg" alt="The Taj Mahal, Agra" fill className="object-cover opacity-60" priority sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative flex items-end min-h-[45vh] sm:min-h-[50vh] md:min-h-[60vh] pt-28 md:pt-36">
                    <div className="container mx-auto px-4 pb-14 md:pb-20">
                        <div className="max-w-4xl">
                            <Breadcrumbs items={[{ label: 'Golden Triangle Tour Cost' }]} className="mb-6 text-white/80" />
                            <Badge className="bg-gold-500 text-gray-900 border-none px-4 py-1.5 font-black uppercase tracking-widest text-xs mb-6">
                                <Wallet className="w-3 h-3 mr-1.5" /> Prices reviewed {reviewedLabel}
                            </Badge>
                            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-5 leading-tight">
                                How Much Does a <span className="text-gold-500">Golden Triangle Tour</span> Cost?
                            </h1>
                            <p className="text-lg text-white/80 font-light max-w-2xl">
                                Private Golden Triangle tours from <strong className="text-white">{privateTour.price} per adult</strong>, day tours from <strong className="text-white">{figures.dayTour.price}</strong>. Every price below is the one on that plan&rsquo;s own page.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Direct answer */}
            <section className="py-14 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <p id="quick-answer" className="text-lg text-gray-600 font-light leading-relaxed">
                        A <strong className="text-gray-900">private Golden Triangle tour</strong> with Guide India Tours starts from <strong>{privateTour.price} per adult</strong>: the {privateTour.title}, {privateTour.duration}. Day tours start from <strong>{figures.dayTour.price} per adult</strong> ({figures.dayTour.title}), and the {figures.agraDay.title} from Delhi starts from <strong>{figures.agraDay.price} per adult</strong>. {sharedPlansSentence} These are &ldquo;from&rdquo; prices in US dollars per adult, for a typical twin-share booking in the standard hotel tier. Your final price is a written quote in your own currency. {ratingLine}.
                    </p>
                </div>
            </section>

            {/* Price table */}
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">{reviewedYear} Price <span className="text-maroon-600">List</span></h2>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-3xl p-4 sm:p-6 overflow-x-auto shadow-sm" tabIndex={0} role="region" aria-label="Golden Triangle tour prices">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-[11px] sm:text-xs font-black uppercase tracking-widest text-gray-500">
                                    <th scope="col" className="py-3 pr-4">Tour</th>
                                    <th scope="col" className="py-3 pr-4 whitespace-nowrap hidden sm:table-cell">Duration</th>
                                    <th scope="col" className="py-3 whitespace-nowrap">From</th>
                                </tr>
                            </thead>
                            {costGroups.map((group) => (
                                <tbody key={group.key}>
                                    <tr>
                                        <th scope="rowgroup" colSpan={3} className="pt-8 pb-2 text-xs font-black uppercase tracking-widest text-maroon-600">{group.heading}</th>
                                    </tr>
                                    {group.rows.map((row) => (
                                        <tr key={row.id} className="border-b border-gray-50 align-top">
                                            <th scope="row" className="py-4 pr-4 font-normal">
                                                <Link href={row.href} className="inline-block font-semibold text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-maroon-600 hover:decoration-maroon-600">{row.title}</Link>
                                                <span className="block sm:hidden text-xs font-semibold uppercase tracking-wider text-gray-500 mt-1.5">{row.duration}</span>
                                                <span className="block text-sm text-gray-500 font-light mt-1.5">{row.inclusions.join(DOT)}</span>
                                            </th>
                                            <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap hidden sm:table-cell">{row.duration}</td>
                                            <td className="py-4 whitespace-nowrap">
                                                <span className="block text-xl font-black text-maroon-600">{row.price}</span>
                                                <span className="block text-xs text-gray-500">per adult</span>
                                            </td>
                                        </tr>
                                    ))}
                                    <tr>
                                        <td colSpan={3} className="pt-3 text-sm">
                                            <div className="flex flex-wrap gap-x-6 gap-y-1">
                                                {group.more.map((link) => (
                                                    <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 min-h-6 font-semibold text-maroon-600 hover:underline">{link.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></Link>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            ))}
                            <tbody>
                                <tr>
                                    <th scope="rowgroup" colSpan={3} className="pt-8 pb-2 text-xs font-black uppercase tracking-widest text-maroon-600">Guide only</th>
                                </tr>
                                <tr className="align-top">
                                    <th scope="row" className="py-4 pr-4 font-normal">
                                        <Link href={guideOnlyRow.href} className="inline-block font-semibold text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-maroon-600 hover:decoration-maroon-600">{guideOnlyRow.title}</Link>
                                        <span className="block text-sm text-gray-500 font-light mt-1.5">{guideOnlyRow.detail}</span>
                                    </th>
                                    <td className="py-4 pr-4 text-sm text-gray-600 whitespace-nowrap hidden sm:table-cell">By the monument or day</td>
                                    <td className="py-4 whitespace-nowrap">
                                        <span className="block text-xl font-black text-maroon-600">{guideOnlyRow.price}</span>
                                        <span className="block text-xs text-gray-500">{guideOnlyRow.unit}</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-gray-500 mt-4 italic">Plan prices are &ldquo;from&rdquo; prices in US dollars per adult, for a typical twin-share booking in the standard hotel tier. The line under each tour comes from that plan&rsquo;s own list of inclusions, and the plan page has the full list. For your exact dates and group, <Link href="/contact" className="text-maroon-600 hover:underline font-semibold">request a written quote</Link>.</p>
                </div>
            </section>

            {/* What affects price */}
            <section className="py-16 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">What Changes the <span className="text-maroon-600">Price</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {priceFactors.map((item) => (
                            <div key={item} className="flex items-start gap-3 bg-white p-5 rounded-2xl border border-gray-100">
                                <Check className="w-5 h-5 text-maroon-600 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-600 font-light">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Cost <span className="text-maroon-600">FAQ</span></h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="bg-ivory-100 p-6 sm:p-8 rounded-3xl border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{faq.question}</h3>
                                <p className="text-gray-600 font-light leading-relaxed">{faq.answer}</p>
                                {faq.link && (
                                    <Link href={faq.link.href} className="inline-flex items-center gap-1.5 min-h-6 mt-4 text-sm font-semibold text-maroon-600 hover:underline">{faq.link.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-4 text-gold-500">
                        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />)}
                        <span className="text-white/70 text-sm ml-2">{siteConfig.rating.value}/5 · {siteConfig.rating.count} Google reviews</span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">Get a written quote for your dates</h2>
                    <p className="text-white/70 font-light mb-8">Tell us your dates, hotel preference and group size, and we will send a written quote on WhatsApp.</p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button asChild className={`${pillButton} border border-transparent bg-gold-500 hover:bg-white text-gray-900`}>
                            <Link href="/contact">Get a Quote <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                        </Button>
                        <Button asChild variant="outline" className={`${pillButton} bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white`}>
                            <Link href="/plans">Browse Tours</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}
