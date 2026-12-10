import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageHero from '@/components/shared/PageHero';
import TajTourLinks from '@/components/shared/TajTourLinks';

export const metadata: Metadata = {
    title: 'Taj Mahal Ticket Price 2026: ₹1,100 Foreigners + ₹200 Mausoleum',
    description: 'Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum; Indians ₹50 plus ₹200; children under 15 free. Where to buy online, which gate is fastest and how a licensed guide handles tickets for you.',
    alternates: {
        canonical: 'https://www.guideindiatours.com/taj-mahal-tickets',
        languages: {
            'en': 'https://www.guideindiatours.com/taj-mahal-tickets',
            'de': 'https://www.guideindiatours.com/de/taj-mahal-eintritt',
            'es': 'https://www.guideindiatours.com/es/entradas-taj-mahal',
            'x-default': 'https://www.guideindiatours.com/taj-mahal-tickets',
        },
    },
    openGraph: { title: 'Taj Mahal Tickets 2026', description: 'Prices, categories, where to buy, mausoleum entry and night viewing.', url: 'https://www.guideindiatours.com/taj-mahal-tickets', type: 'article', images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }] },
};

const faqs = [
    { q: 'How much is a Taj Mahal ticket for foreigners?', a: 'The Archaeological Survey of India charges foreign visitors ₹1,100 for entry to the Taj Mahal complex plus an additional ₹200 to enter the central mausoleum chamber, for a total of ₹1,300. Prices are subject to change — verify on the official ASI portal before your visit.' },
    { q: 'How much is a Taj Mahal ticket for Indian citizens?', a: 'Indian citizens pay ₹50 for entry to the complex plus ₹200 for the mausoleum, totalling ₹250. SAARC and BIMSTEC nationals pay ₹540 plus ₹200.' },
    { q: 'Are children free at the Taj Mahal?', a: 'Yes. There is no entry fee for children below the age of 15, whether Indian or foreign.' },
    { q: 'Can I buy Taj Mahal tickets online?', a: 'Yes. The official Taj Mahal site names asi.payumoney.com and asiagracircle.in for e-tickets, for both foreign and Indian visitors. Buying online takes ₹50 off each foreign visitor ticket and ₹5 off each Indian visitor ticket, and saves the wait at the gate counters.' },
    { q: 'Is there a combo ticket for Taj Mahal and Agra Fort?', a: 'There is no single combined ticket. The official fee table does list a lower price at the other Agra monuments after you have visited the Taj Mahal: for a foreign visitor Agra Fort is ₹600 instead of ₹650, Fatehpur Sikri ₹600 instead of ₹610, and Itimad-ud-Daulah and Akbar\'s Tomb ₹300 instead of ₹310.' },
    { q: 'Are night viewing tickets the same as day tickets?', a: 'No. Night viewing is ticketed separately and runs on five nights a month: the full moon night and the two nights before and after it, in batches of up to 50 people. There is no night viewing on Fridays or during the month of Ramzan. Dates and booking are on the official night viewing page.' },
];

const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: 'Taj Mahal Tickets 2026', author: { '@type': 'Person', name: 'Avneesh Dixit', url: 'https://www.guideindiatours.com/about/avneesh-dixit' }, publisher: { '@id': 'https://www.guideindiatours.com/#organization' }, url: 'https://www.guideindiatours.com/taj-mahal-tickets', datePublished: '2026-06-01', dateModified: '2026-12-10', about: { '@id': 'https://www.guideindiatours.com/taj-mahal-guide#taj-mahal' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['main h2', 'main details'] }, mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const prices = [
    { label: 'Foreign visitor', complex: '₹1,100', mausoleum: '₹200', total: '₹1,300' },
    { label: 'SAARC / BIMSTEC', complex: '₹540', mausoleum: '₹200', total: '₹740' },
    { label: 'Indian citizen', complex: '₹50', mausoleum: '₹200', total: '₹250' },
    { label: 'Child under 15', complex: 'Free', mausoleum: '—', total: 'Free' },
];

export default function TajMahalTickets() {
    return (
        <main className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <PageHero
                breadcrumbs={[{ label: 'Taj Mahal Guide', href: '/taj-mahal-guide' }, { label: 'Tickets' }]}
                badge="Updated 2026"
                title="Taj Mahal Tickets"
                subtitle="Current prices for every visitor category, where to buy them, and how to skip the line."
            />

            <section className="py-12 bg-ivory-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10 shadow-sm overflow-x-auto" tabIndex={0} role="region" aria-label="Taj Mahal ticket prices">
                        <p className="text-[11px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-maroon-600 mb-4">Quick Answer</p>
                        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900">Current ticket prices</h2>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-200 text-[11px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    <th className="py-3 pr-4">Category</th>
                                    <th className="py-3 pr-4">Complex entry</th>
                                    <th className="py-3 pr-4">Mausoleum</th>
                                    <th className="py-3">Total</th>
                                </tr>
                            </thead>
                            <tbody className="font-light text-gray-700">
                                {prices.map((p) => (
                                    <tr key={p.label} className="border-b border-gray-50">
                                        <td className="py-4 pr-4 font-semibold text-gray-900">{p.label}</td>
                                        <td className="py-4 pr-4">{p.complex}</td>
                                        <td className="py-4 pr-4">{p.mausoleum}</td>
                                        <td className="py-4 font-bold">{p.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="text-xs text-gray-500 mt-6">Fees include ASI and ADA charges, as listed on the <a href="https://www.tajmahal.gov.in/visiting-hours.aspx" rel="noopener" className="underline">official Taj Mahal site</a> on 10 December 2026. The mausoleum fee is optional. Fees can change, so confirm before your visit.</p>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-3xl space-y-12 text-lg text-gray-600 font-light leading-relaxed">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Where to buy</h2>
                        <p>Online: the official Taj Mahal site names <a href="https://asi.payumoney.com" rel="noopener" className="text-maroon-600 underline">asi.payumoney.com</a> and <a href="https://www.asiagracircle.in" rel="noopener" className="text-maroon-600 underline">asiagracircle.in</a> for e-tickets, for both foreign and Indian visitors. An online ticket costs ₹50 less for a foreign visitor and ₹5 less for an Indian visitor. When we checked on 10 December 2026, asi.payumoney.com forwarded to eticket.webfront.in/asi, and asiagracircle.in linked to that same portal. Our <Link href="/taj-mahal-online-ticket-booking" className="text-maroon-600 underline">guide to booking online</Link> goes through it screen by screen.</p>
                        <p className="mt-4">At the gate: counters at the East Gate and the West Gate (near Saheli Burj) sell tickets from one hour before sunrise until 45 minutes before sunset. The South Gate is exit only at present. Foreign and Indian visitors queue separately.</p>
                        <p className="mt-4">The Taj Mahal is closed on Fridays, so no tickets are sold for that day. See <Link href="/taj-mahal-opening-hours" className="text-maroon-600 underline">opening hours for any date</Link>.</p>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">The mausoleum entry add-on</h2>
                        <p>The standard ticket gets you into the complex, gardens and onto the main platform. To step inside the central mausoleum chamber (where the cenotaphs of Mumtaz and Shah Jahan sit) you need the additional &#8377;200 mausoleum entry on top &mdash; this is the same for every visitor category.</p>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Agra Fort and the other monuments</h2>
                        <p>There is no single combined ticket. The official fee table lists a lower price at the other Agra monuments once you have visited the Taj Mahal: for a foreign visitor, Agra Fort is &#8377;600 instead of &#8377;650, Fatehpur Sikri &#8377;600 instead of &#8377;610, and Itimad-ud-Daulah (the Baby Taj) and Akbar&apos;s Tomb at Sikandra &#8377;300 instead of &#8377;310. Mehtab Bagh is &#8377;300. The Taj Museum inside the complex is free and opens from 10:00 AM to 5:00 PM.</p>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Night viewing</h2>
                        <p>Night viewing is ticketed separately. The official site lists it on five nights a month, the full moon night and the two nights before and after it, between 8:00 PM and 11:59 PM in eight batches of up to 50 people for half an hour each. There is no night viewing on Fridays or during the month of Ramzan. Dates and booking are on the <a href="https://www.tajmahal.gov.in/night-view.aspx" rel="noopener" className="text-maroon-600 underline">official night viewing page</a>.</p>
                    </div>

                    <p className="text-sm text-gray-500 border-t border-gray-100 pt-6">Source: the official Taj Mahal site of the Department of Tourism, Government of Uttar Pradesh (<a href="https://www.tajmahal.gov.in/visiting-hours.aspx" rel="noopener" className="underline">visiting hours and fees</a>, <a href="https://www.tajmahal.gov.in/ticketing.aspx" rel="noopener" className="underline">fees at Agra monuments</a>), read on 10 December 2026. Confirm current fees and rules there before you travel.</p>
                </div>
            </section>

            <section className="py-20 md:py-28 bg-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-12 text-center">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {faqs.map((f, i) => (
                            <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <summary className="cursor-pointer list-none px-8 py-6 flex items-center justify-between gap-4 text-lg font-bold text-gray-900">
                                    <span>{f.q}</span>
                                    <span className="text-maroon-600 transition-transform group-open:rotate-45 text-2xl leading-none flex-shrink-0">+</span>
                                </summary>
                                <div className="px-8 pb-8 -mt-2 text-gray-500 font-light leading-relaxed">{f.a}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Skip the line entirely.</h2>
                    <p className="text-white/70 font-light mb-8">Book a private Taj Mahal tour and we handle tickets, the best gate, and a government-approved guide.</p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <Link href="/same-day-agra-tour-from-delhi" className="flex items-center gap-3">View Taj Mahal Tours <ArrowRight className="w-5 h-5" /></Link>
                    </Button>
                </div>
            </section>
            <TajTourLinks exclude="/same-day-agra-tour-from-delhi" />
        </main>
    );
}
