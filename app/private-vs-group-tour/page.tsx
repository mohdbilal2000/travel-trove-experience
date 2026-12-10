import { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schemaGenerator';
import { siteConfig } from '@/lib/siteConfig';
import { costFigures } from '@/data/tourCost';
import { Check, Minus, ArrowRight, Scale } from 'lucide-react';

/*
 * Every price on this page is read from data/plans through data/tourCost.ts, the same figures
 * as /golden-triangle-tour-cost. Do not type a company price in this file.
 */

const URL = `${siteConfig.url}/private-vs-group-tour`;
const dayTour = costFigures.privateDayTour;
const privateTour = costFigures.privateGoldenTriangle;

const ratingLine = `Rated ${siteConfig.rating.value} out of 5 from ${siteConfig.rating.count} Google reviews`;

const title = 'Private vs Group Tour in India: Which Is Worth It?';
const description = `Private and group tours of the Golden Triangle compared: itinerary, pace, vehicle, guide and price. Our private day tours start from ${dayTour.price} per adult.`;

export const metadata: Metadata = {
    title,
    description,
    keywords: ['private vs group tour india', 'is a private tour worth it india', 'golden triangle private or group', 'private tour india price'],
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

const rows = [
    { feature: 'Itinerary', priv: 'Built around your interests', group: 'Usually fixed for everyone' },
    { feature: 'Pace', priv: 'Your preferred pace', group: 'Set by the schedule' },
    { feature: 'Pickup', priv: 'Agreed in your written quote', group: 'Usually a fixed meeting point' },
    { feature: 'Guide', priv: 'A government-approved licensed guide for your party only', group: 'Shared with the whole group' },
    { feature: 'Vehicle', priv: 'Private air-conditioned vehicle with a professional driver', group: 'Shared coach or van' },
    { feature: 'Starting price', priv: `From ${dayTour.price} per adult (${dayTour.title})`, group: 'Often lower per person' },
    { feature: 'Suits', priv: 'Travelers who want their own pace and privacy', group: 'Travelers who want company and a lower price' },
];

type Faq = { question: string; answer: string; link?: { href: string; label: string } };

const faqs: Faq[] = [
    {
        question: 'Is a private tour worth it in India?',
        answer: `It depends on what you want from the trip. A private tour gives you your own vehicle, a guide for your party only and an itinerary built around your interests. A group tour usually costs less per person and follows a fixed schedule. Our private day tours start from ${dayTour.price} per adult, and private Golden Triangle tours start from ${privateTour.price} per adult.`,
    },
    {
        question: 'How much does a private Golden Triangle tour cost?',
        answer: `Private Golden Triangle tours with Guide India Tours start from ${privateTour.price} per adult for the ${privateTour.title}, ${privateTour.duration}. Private day tours start from ${dayTour.price} per adult for the ${dayTour.title}. These are "from" prices for a typical twin-share booking in the standard hotel tier.`,
        link: { href: '/golden-triangle-tour-cost', label: 'See every plan and its price' },
    },
    {
        question: 'Can solo and female travelers take a private tour?',
        answer: 'Yes. On a private tour you travel in your own vehicle with a professional driver and a government-approved licensed guide, and you can message our team on WhatsApp. For practical advice, read our guide on safety in the Golden Triangle.',
        link: { href: '/blog/is-the-golden-triangle-safe-for-tourists', label: 'Is the Golden Triangle safe for tourists?' },
    },
    {
        question: 'Can I book a private tour directly with you?',
        answer: `Yes. Message us on WhatsApp at ${siteConfig.whatsappDisplay} or email ${siteConfig.email}. You get a written quote in your own currency that lists what is and is not included. You pay a 25% advance to confirm, and the balance on arrival on the first day of the tour.`,
    },
];

const directPoints = [
    'A written quote in your own currency',
    'The quote lists what is and is not included',
    `WhatsApp contact with the team that runs your tour: ${siteConfig.whatsappDisplay}`,
    'A 25% advance to confirm, and the balance on arrival on the first day',
];

const pillButton = 'rounded-full px-6 sm:px-8 py-3.5 h-auto min-h-12 max-w-full whitespace-normal text-center font-bold text-sm uppercase tracking-widest';

export default function PrivateVsGroupPage() {
    const faqSchema = generateFAQSchema(faqs);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: 'https://www.guideindiatours.com' },
        { name: 'Private vs Group Tour', url: URL },
    ]);

    return (
        <main className="bg-ivory-100 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            {/* Hero */}
            <section className="bg-royal-800 text-white py-20 md:py-28">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Breadcrumbs items={[{ label: 'Private vs Group Tour' }]} className="mb-6 text-white/70" />
                    <Badge className="bg-gold-500 text-gray-900 border-none px-4 py-1.5 font-black uppercase tracking-widest text-xs mb-6">
                        <Scale className="w-3 h-3 mr-1.5" /> Side by Side
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-display font-bold mb-5 leading-tight">
                        Private vs Group Tour in India: <span className="text-gold-500">Which Is Worth It?</span>
                    </h1>
                    <p className="text-lg text-white/70 font-light max-w-2xl">
                        Itinerary, pace, vehicle, guide and price compared, with the prices of our own private tours.
                    </p>
                </div>
            </section>

            {/* Direct answer */}
            <section className="py-14 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <p id="quick-answer" className="text-lg text-gray-600 font-light leading-relaxed">
                        A <strong className="text-gray-900">private tour</strong> gives you your own vehicle, a guide for your party only and an itinerary built around your interests. A <strong>group tour</strong> usually costs less per person and follows a fixed schedule, with a shared guide and vehicle. With Guide India Tours, private day tours start from <strong>{dayTour.price} per adult</strong> ({dayTour.title}), and private Golden Triangle tours start from <strong>{privateTour.price} per adult</strong> ({privateTour.title}, {privateTour.duration}). {ratingLine}.
                    </p>
                </div>
            </section>

            {/* Comparison table */}
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Private vs Group, <span className="text-maroon-600">Side by Side</span></h2>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-3xl p-4 sm:p-6 overflow-x-auto shadow-sm" tabIndex={0} role="region" aria-label="Private tour and group tour compared">
                        {/*
                          * On a phone each row is a two-column grid: the feature on its own line, then the
                          * private and group cells side by side, so both columns fit without sideways
                          * scrolling. From the sm breakpoint up it is an ordinary table. The explicit roles
                          * keep it a table for screen readers while the rows are laid out as a grid.
                          */}
                        <table role="table" className="block sm:table w-full text-left">
                            <thead role="rowgroup" className="block sm:table-header-group">
                                <tr role="row" className="grid grid-cols-2 gap-x-4 sm:table-row border-b border-gray-100 text-[11px] sm:text-xs font-black uppercase tracking-widest text-gray-500">
                                    <td role="cell" className="sr-only sm:not-sr-only" />
                                    <th role="columnheader" scope="col" className="py-3 sm:pr-4 text-maroon-600">Private Tour</th>
                                    <th role="columnheader" scope="col" className="py-3">Group Tour</th>
                                </tr>
                            </thead>
                            <tbody role="rowgroup" className="block sm:table-row-group">
                                {rows.map((r) => (
                                    <tr key={r.feature} role="row" className="grid grid-cols-2 gap-x-4 sm:table-row border-b border-gray-50 align-top">
                                        <th role="rowheader" scope="row" className="col-span-2 pt-4 pb-2 sm:py-4 sm:pr-4 font-bold text-gray-900">{r.feature}</th>
                                        <td role="cell" className="pb-4 sm:py-4 sm:pr-4 text-sm text-gray-700"><span className="inline-flex items-start gap-1.5"><Check className="w-4 h-4 text-maroon-600 flex-shrink-0 mt-0.5" aria-hidden="true" />{r.priv}</span></td>
                                        <td role="cell" className="pb-4 sm:py-4 text-sm text-gray-600"><span className="inline-flex items-start gap-1.5"><Minus className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" aria-hidden="true" />{r.group}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-gray-500 mt-4 italic">The private column describes our own tours. The group column describes group tours in general, and each operator differs. <Link href="/golden-triangle-tour-cost" className="text-maroon-600 hover:underline font-semibold">See every plan and its price</Link>.</p>
                </div>
            </section>

            {/* Booking direct */}
            <section className="py-16 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Booking <span className="text-maroon-600">Direct</span></h2>
                    </div>
                    <p className="text-gray-600 font-light leading-relaxed mb-6">
                        You can book any of our tours directly with us and get a written quote from the team that runs the tour. Here is how it works:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {directPoints.map((item) => (
                            <div key={item} className="flex items-start gap-3 bg-white p-5 rounded-2xl border border-gray-100"><Check className="w-5 h-5 text-maroon-600 flex-shrink-0 mt-0.5" aria-hidden="true" /><span className="text-sm text-gray-600 font-light">{item}</span></div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-6">Cancellation terms are on our <Link href="/refund-policy" className="text-maroon-600 hover:underline font-semibold">refund policy</Link> page.</p>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-1 bg-maroon-600" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">FAQ</h2>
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
                    <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">Get a private tour quote</h2>
                    <p className="text-white/70 font-light mb-8">Tell us your dates, hotel preference and group size, and we will send a written quote on WhatsApp.</p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button asChild className={`${pillButton} border border-transparent bg-gold-500 hover:bg-white text-gray-900`}>
                            <Link href="/contact">Get a Quote <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                        </Button>
                        <Button asChild variant="outline" className={`${pillButton} bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white`}>
                            <Link href="/golden-triangle-tour-cost">See Prices</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}
