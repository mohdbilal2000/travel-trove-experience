import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Car, Train, Bus, Plane } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageHero from '@/components/shared/PageHero';
import { planUsd } from '@/lib/planLookup';
import { centralKm, airportKm, driveTime, driveTimeShort, officialDriveTime, roundTripDriveTime, fatehpurSikriKm } from '@/data/delhiAgraRoute';

export const metadata: Metadata = {
    title: 'Delhi to Agra Tour 2026: Same Day, Overnight, Options & Cost',
    description: `Delhi to Agra is about ${centralKm} km by the Yamuna Expressway, ${driveTime} by private car. Same day or overnight, car or train, and our private tours.`,
    alternates: {
        canonical: 'https://www.guideindiatours.com/delhi-to-agra-tour',
        languages: {
            'en': 'https://www.guideindiatours.com/delhi-to-agra-tour',
            'x-default': 'https://www.guideindiatours.com/delhi-to-agra-tour',
        },
    },
    openGraph: { title: 'Delhi to Agra Tour 2026', description: 'Same day vs overnight, train vs car, cost comparison and itinerary.', url: 'https://www.guideindiatours.com/delhi-to-agra-tour', type: 'article' },
};

const faqs = [
    { q: 'How long does it take to get from Delhi to Agra?', a: `By private car on the Yamuna Expressway we plan on ${driveTime} door to door. The Agra district administration’s page says the drive is “${officialDriveTime}”. By train, the Gatimaan Express was timetabled at 1 hour 40 minutes between Hazrat Nizamuddin and Agra Cantt when it launched in 2016; check today’s times on IRCTC or by calling 139.` },
    { q: 'How far is Agra from Delhi by road?', a: `About ${centralKm} km from central Delhi to the Taj Mahal by the Yamuna Expressway, and about ${airportKm} km from Delhi airport, measured on OpenStreetMap road data. The older highway through Mathura is about 10 km shorter. Our Delhi to Agra by road guide lists the distance from five starting points.` },
    { q: 'Is a Delhi to Agra same-day tour worth it?', a: `It works well if your time in India is tight. It is a long day, with about ${roundTripDriveTime} of it on the road there and back. You leave Delhi early, see the Taj Mahal and Agra Fort with your guide, and are back in Delhi in the evening.` },
    { q: 'Should I take the train or hire a car?', a: 'The Gatimaan Express is fast and comfortable, but it is one train each way, its launch timetable did not run on Fridays, and you still need transport in Agra. A private car is door to door, leaves when you are ready and works for a group. We also list a Same Day Agra Tour by Train, with the train tickets, a car in Agra and a guide included.' },
    { q: 'How much does a Delhi to Agra tour cost?', a: `Our private same-day tour from Delhi starts from ${planUsd(2001)} per adult, with a private air-conditioned car, an English-speaking guide, all monument entrance fees, breakfast and lunch. The sunrise version starts from ${planUsd(2000)} per adult. We confirm the exact figure in a written quote.` },
    { q: 'Is there a flight from Delhi to Agra?', a: 'The Agra district administration describes Agra’s airport as a seasonal commercial airport, with a flight from New Delhi of less than an hour. That page is dated 2019 and schedules change, so confirm that a flight runs on your date before you plan around it. We list a Same Day Agra Tour by Flight; ask us whether it can run on your date.' },
    { q: 'Can you visit Taj Mahal and Agra Fort in one day from Delhi?', a: `Yes. Both of our same-day tours from Delhi visit the Taj Mahal and Agra Fort, and the plans also list Fatehpur Sikri and Itimad-ud-Daulah. Fatehpur Sikri is about ${fatehpurSikriKm} km beyond Agra, so if you would rather have a shorter day, tell us when you enquire.` },
];

const tripSchema = {
    '@context': 'https://schema.org', '@type': 'TouristTrip',
    name: 'Delhi to Agra Same-Day Tour',
    description: 'Private guided tour from Delhi to Agra and back, covering the Taj Mahal and Agra Fort with a government-approved guide.',
    url: 'https://www.guideindiatours.com/delhi-to-agra-tour',
    touristType: ['Sightseeing', 'Cultural', 'Historical'],
    itinerary: {
        '@type': 'ItemList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Delhi pickup', description: 'Pickup from your address in Delhi NCR: in the middle of the night for the sunrise tour, at about 6:00 AM for the daytime tour.' },
            { '@type': 'ListItem', position: 2, name: 'Drive to Agra', description: `Yamuna Expressway, about ${centralKm} km from central Delhi, ${driveTime}.` },
            { '@type': 'ListItem', position: 3, name: 'Taj Mahal visit', description: 'Guided visit with a government-approved guide.' },
            { '@type': 'ListItem', position: 4, name: 'Agra Fort', description: 'Guided visit to the Mughal fort.' },
            { '@type': 'ListItem', position: 5, name: 'Fatehpur Sikri and Itimad-ud-Daulah', description: 'Both are listed on our same-day plans. Breakfast and lunch are included.' },
            { '@type': 'ListItem', position: 6, name: 'Return to Delhi', description: 'Drive back by the Yamuna Expressway, with drop-off at your address.' },
        ],
    },
    touristDestination: [
        { '@type': 'Place', '@id': 'https://www.guideindiatours.com/taj-mahal-guide#taj-mahal', name: 'Taj Mahal', address: { '@type': 'PostalAddress', addressLocality: 'Agra', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' } },
        { '@type': 'Place', name: 'Agra Fort', address: { '@type': 'PostalAddress', addressLocality: 'Agra', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' } },
    ],
    provider: { '@id': 'https://www.guideindiatours.com/#organization' },
};

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['main h2', 'main details'] }, mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

const options = [
    { mode: 'Private car', icon: Car, time: driveTimeShort, verdict: 'Most flexible', note: 'Door to door, at the times you choose, and it works for a group.' },
    { mode: 'Gatimaan Express train', icon: Train, time: 'Timetabled 1h 40m', verdict: 'Fast but fixed', note: 'One train each way, and its launch timetable skipped Fridays. You still need transport in Agra.' },
    { mode: 'Bus', icon: Bus, time: 'Timings vary', verdict: 'Not door to door', note: 'Agra’s two interstate terminals are Idgah Bus Stand, 8 km from the Taj Mahal, and ISBT, 12 km from it. You need onward transport at both ends.' },
    { mode: 'Flight', icon: Plane, time: 'Under an hour in the air', verdict: 'Check schedules', note: 'The district administration describes Agra’s airport as seasonal. Confirm that a flight runs on your date.' },
];

export default function DelhiToAgraTour() {
    return (
        <main className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([tripSchema, faqSchema]) }} />

            <PageHero
                breadcrumbs={[{ label: 'Delhi to Agra Tour' }]}
                badge={`${centralKm} km · ${driveTimeShort}`}
                title="Delhi to Agra Tour"
                subtitle="Same day or overnight, by car or by train: how to do Delhi to Agra and back."
            />

            <section className="py-12 bg-ivory-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-maroon-600 mb-4">Quick Answer</p>
                        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900">Delhi to Agra at a glance</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-gray-700 font-light">
                            <li><strong className="text-gray-900">Distance:</strong> about {centralKm} km from central Delhi by the Yamuna Expressway, {airportKm} km from the airport</li>
                            <li><strong className="text-gray-900">Drive time:</strong> {driveTime} by private car</li>
                            <li><strong className="text-gray-900">Train:</strong> Gatimaan Express, timetabled at 1h 40m</li>
                            <li><strong className="text-gray-900">Same-day tour:</strong> {roundTripDriveTime} on the road, there and back</li>
                            <li><strong className="text-gray-900">For sunrise:</strong> a pickup in the middle of the night</li>
                            <li><strong className="text-gray-900">Also on the plan:</strong> Fatehpur Sikri, about {fatehpurSikriKm} km beyond Agra</li>
                        </ul>
                        <p className="mt-6 text-sm text-gray-500">The distance from five starting points, the toll plazas and the speed limits are in <Link href="/delhi-to-agra-by-road" className="text-maroon-600 underline">Delhi to Agra by road</Link>.</p>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-12">How to get from Delhi to Agra</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {options.map((o) => (
                            <div key={o.mode} className="bg-white border border-gray-100 rounded-2xl p-6 flex gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-maroon-600/10 flex items-center justify-center text-maroon-600 flex-shrink-0"><o.icon size={24} /></div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1"><h3 className="text-xl font-display font-bold text-gray-900">{o.mode}</h3><span className="text-xs font-bold text-gray-500">{o.time}</span></div>
                                    <Badge className="bg-maroon-600/10 text-maroon-600 border-none text-[10px] font-black uppercase tracking-widest mb-3">{o.verdict}</Badge>
                                    <p className="text-gray-500 font-light leading-relaxed text-base">{o.note}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-8 text-sm text-gray-500">Train figures are from the Ministry of Railways&rsquo; launch timetable of April 2016; check today&rsquo;s times on IRCTC or by calling 139. Bus terminals and the airport are as described by the Agra district administration.</p>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-gray-50">
                <div className="container mx-auto px-4 max-w-3xl space-y-12 text-lg text-gray-600 font-light leading-relaxed">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Same-day Delhi to Agra itinerary</h2>
                        <p className="mb-6">This is what our Same Day Agra Sunrise Tour covers, start to finish. The Taj Mahal opens 30 minutes before sunrise, and sunrise moves through the year, so the pickup time moves with it: see <Link href="/taj-mahal-opening-hours" className="text-maroon-600 underline">opening hours for any date</Link>.</p>
                        <ol className="space-y-3 list-decimal pl-6">
                            <li><strong className="text-gray-900">Pickup in Delhi NCR, in the middle of the night.</strong> From your hotel, the airport or any address.</li>
                            <li><strong className="text-gray-900">Drive to Agra.</strong> {driveTime} by the Yamuna Expressway.</li>
                            <li><strong className="text-gray-900">Taj Mahal at sunrise.</strong> With your guide.</li>
                            <li><strong className="text-gray-900">Agra Fort.</strong> The Mughal fort, a UNESCO World Heritage site.</li>
                            <li><strong className="text-gray-900">Fatehpur Sikri and Itimad-ud-Daulah.</strong> Both are on the plan. Fatehpur Sikri is about {fatehpurSikriKm} km beyond Agra.</li>
                            <li><strong className="text-gray-900">Drive back to Delhi NCR in the evening.</strong> With drop-off at your address.</li>
                        </ol>
                        <p className="mt-6">Breakfast and lunch are included, and the order after the Taj Mahal can vary on the day. Our Same Day Agra Tour without the sunrise start typically leaves Delhi at 6:00 AM.</p>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Or stay the night in Agra</h2>
                        <p>If you can spare a night, staying in Agra makes the day easier. Check in the evening before, see the Taj Mahal at sunrise without the night drive, then Agra Fort and Itimad-ud-Daulah at your own pace, and drive back to Delhi or on to Jaipur in the afternoon.</p>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Why book this as a private guided tour</h2>
                        <p>You can do this trip on your own: the road is described in <Link href="/delhi-to-agra-by-road" className="text-maroon-600 underline">Delhi to Agra by road</Link>, and the ticket in <Link href="/taj-mahal-online-ticket-booking" className="text-maroon-600 underline">how to book Taj Mahal tickets online</Link>. On a private tour the car, the driver, the guide, the entrance fees and the timing are arranged for you.</p>
                    </div>
                </div>
            </section>

            <section className="py-20">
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
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Book a private Delhi to Agra tour.</h2>
                    <p className="text-white/70 font-light mb-8">Car, government-approved guide, tickets and timing handled. Same day or overnight.</p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <Link href="/plans" className="flex items-center gap-3">View Delhi&ndash;Agra Tours <ArrowRight className="w-5 h-5" /></Link>
                    </Button>
                </div>
            </section>
        </main>
    );
}
