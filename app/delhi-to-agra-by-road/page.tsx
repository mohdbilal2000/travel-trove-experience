import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/shared/PageHero';
import TajTourLinks from '@/components/shared/TajTourLinks';
import { planUsd } from '@/lib/planLookup';
import {
    ROUTE_CHECKED, ROUTE_CHECKED_LABEL, routeSources as src, expressway, officialKm, officialDriveTime,
    measuredRoutes, centralKm, airportKm, shortestKm, longestKm, toMiles, driveTime, tollPlazaNames as plazaList,
} from '@/data/delhiAgraRoute';

// Every figure on this page comes from data/delhiAgraRoute.ts, which says for each one whether it is
// official, measured or the company's own. Change the numbers there, not here.
const PAGE_URL = 'https://www.guideindiatours.com/delhi-to-agra-by-road';
const highwayShort = Math.min(...measuredRoutes.map((r) => r.highwayKm));
const highwayLong = Math.max(...measuredRoutes.map((r) => r.highwayKm));
const indiaGate = measuredRoutes.find((r) => r.from === 'India Gate')!;
const minutesAtLimit = Math.round((expressway.usedForTajKm / expressway.lightVehicleLimitKmh) * 60);

export const metadata: Metadata = {
    title: 'Delhi to Agra Distance by Yamuna Expressway and by Car',
    description: `Delhi to the Taj Mahal is about ${centralKm} km by the Yamuna Expressway from Connaught Place, ${airportKm} km from the airport. Route, tolls, speed limits and drive time.`,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Delhi to Agra by Road',
        description: `About ${centralKm} km from central Delhi by the Yamuna Expressway. The route, the old highway, speed limits, toll plazas and drive time.`,
        url: PAGE_URL,
        type: 'article',
        images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }],
    },
};

const quickFacts = [
    { term: 'By the Yamuna Expressway', detail: `${shortestKm} to ${longestKm} km (${toMiles(shortestKm)} to ${toMiles(longestKm)} miles), depending on where in Delhi you start.` },
    { term: 'By the old highway via Mathura', detail: `${highwayShort} to ${highwayLong} km. Shorter, and it runs through towns.` },
    { term: 'The expressway itself', detail: `${expressway.km} km, ${expressway.lanes} lanes, from ${expressway.start} to ${expressway.end}.` },
    { term: 'Speed limit', detail: `${expressway.lightVehicleLimitKmh} km/h for cars, ${expressway.heavyVehicleLimitKmh} km/h for heavy vehicles.` },
    { term: 'Toll plazas', detail: `Three: ${plazaList}.` },
    { term: 'Drive time', detail: `We plan on ${driveTime} door to door by private car. The Agra district administration says “${officialDriveTime}”.` },
];

const faqs = [
    { q: 'What is the distance from Delhi to Agra by the Yamuna Expressway?', a: `About ${centralKm} km from Connaught Place to the Taj Mahal, and about ${airportKm} km from Delhi airport’s Terminal 3, measured on OpenStreetMap road data on ${ROUTE_CHECKED_LABEL}. The expressway itself is ${expressway.km} km long and starts in Greater Noida, not in Delhi, so the total depends on where in Delhi you set off.` },
    { q: 'How long is the Yamuna Expressway?', a: `${expressway.km} km, according to the Yamuna Expressway Industrial Development Authority. It is a ${expressway.lanes}-lane, access-controlled road from ${expressway.start} to ${expressway.end}, and it opened on ${expressway.opened}. A car going to the Taj Mahal drives about ${expressway.usedForTajKm} km of it.` },
    { q: 'How long does it take to drive from Delhi to Agra?', a: `We plan on ${driveTime} door to door by private car on the Yamuna Expressway. The Agra district administration’s page says the drive is “${officialDriveTime}”. The expressway authority gives ${expressway.authorityMinutes} minutes for the expressway alone.` },
    { q: 'What is the speed limit on the Yamuna Expressway?', a: `${expressway.lightVehicleLimitKmh} km/h for light motor vehicles such as cars and ${expressway.heavyVehicleLimitKmh} km/h for heavy vehicles, as listed by the expressway authority. It also tells drivers to reduce speed in bad weather.` },
    { q: 'How many toll plazas are on the Yamuna Expressway?', a: `Three main toll plazas: ${expressway.tollPlazas.map((p) => `${p.name} at kilometer ${p.kmStone}`).join(', ')}. The authority says all three have electronic toll collection for vehicles with pre-paid tags.` },
    { q: 'Is the old highway shorter than the Yamuna Expressway?', a: `Yes, in distance. From India Gate the old highway through Faridabad, Palwal and Mathura measures about ${indiaGate.highwayKm} km against about ${indiaGate.expresswayKm} km by the expressway. The official Taj Mahal site gives ${officialKm.delhi} km for Delhi. The expressway is access-controlled, while the old highway passes through towns.` },
    { q: 'Is there a metro from Delhi to Agra?', a: 'No. Delhi Metro’s own description of its network reaches Noida, Ghaziabad, Gurgaon, Faridabad, Bahadurgarh and Ballabhgarh, not Agra. Agra has a metro of its own that runs inside the city, from Taj East Gate to Mankameshwar.' },
];

const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Delhi to Agra by road: distance by the Yamuna Expressway and by the old highway',
        author: { '@id': 'https://www.guideindiatours.com/#organization' },
        publisher: { '@id': 'https://www.guideindiatours.com/#organization' },
        url: PAGE_URL,
        datePublished: ROUTE_CHECKED,
        dateModified: ROUTE_CHECKED,
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['main h2', 'main details'] },
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

const h2 = 'text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6';
const ext = 'text-maroon-600 underline break-words';
const strong = 'font-semibold text-gray-900';

export default function DelhiToAgraByRoad() {
    return (
        <main className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <PageHero
                breadcrumbs={[{ label: 'Delhi to Agra Tour', href: '/delhi-to-agra-tour' }, { label: 'By road' }]}
                badge={`Measured ${ROUTE_CHECKED_LABEL}`}
                title="Delhi to Agra by Road"
                subtitle="The distance by the Yamuna Expressway and by the old highway, from where you actually start, with the speed limits, toll plazas and drive time."
            />

            <section className="py-12 bg-ivory-100" aria-labelledby="quick-answer">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 md:p-10 shadow-sm">
                        <p className="text-[11px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-maroon-600 mb-4">Quick Answer</p>
                        <h2 id="quick-answer" className="text-2xl font-display font-bold mb-4 text-gray-900">How far it is</h2>
                        <p className="text-gray-600 font-light leading-relaxed mb-6">
                            By the Yamuna Expressway, Delhi to the Taj Mahal is about <strong className={strong}>{centralKm} km</strong> from Connaught Place and about <strong className={strong}>{airportKm} km</strong> from Delhi airport. The expressway itself is {expressway.km} km long and starts in Greater Noida, so the rest is the drive out of Delhi and the last stretch into Agra.
                        </p>
                        <dl className="divide-y divide-gray-100 border-t border-gray-100">
                            {quickFacts.map((f) => (
                                <div key={f.term} className="py-3.5 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-6">
                                    <dt className="text-sm font-bold text-gray-900">{f.term}</dt>
                                    <dd className="mt-1 sm:mt-0 text-gray-600 font-light">{f.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-3xl space-y-16 text-lg text-gray-600 font-light leading-relaxed">
                    <div>
                        <h2 className={h2}>The distance from where you start</h2>
                        <p>
                            &ldquo;Delhi to Agra&rdquo; has no single distance, because Delhi is large and the expressway does not begin in it. These are the road distances to the Taj Mahal from five common starting points.
                        </p>
                        <div className="mt-6 bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Road distance from Delhi to the Taj Mahal by starting point">
                            <table className="w-full text-left text-base">
                                <thead>
                                    <tr className="border-b border-gray-200 text-[11px] font-black uppercase tracking-widest text-gray-500">
                                        <th className="py-3 px-4">Starting from</th>
                                        <th className="py-3 px-4">Yamuna Expressway</th>
                                        <th className="py-3 px-4">Old highway</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-700">
                                    {measuredRoutes.map((r) => (
                                        <tr key={r.from} className="border-b border-gray-50 last:border-0">
                                            <td className="py-3.5 px-4 font-semibold text-gray-900">{r.from}</td>
                                            <td className="py-3.5 px-4"><span className="font-bold">{r.expresswayKm} km</span> <span className="text-gray-500 whitespace-nowrap">({toMiles(r.expresswayKm)} mi)</span></td>
                                            <td className="py-3.5 px-4">{r.highwayKm} km <span className="text-gray-500 whitespace-nowrap">({toMiles(r.highwayKm)} mi)</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-6 text-base">
                            How we measured: driving distance on OpenStreetMap road data, routed with the OSRM engine on {ROUTE_CHECKED_LABEL}, from each place to the road nearest the Taj Mahal. The expressway figures go by way of Pari Chowk, where the expressway begins. As a check on the method, the old highway from India Gate comes to {indiaGate.highwayKm} km, and the <a href={src.tajRoadDistances} rel="noopener" className={ext}>official Taj Mahal site</a> prints {officialKm.delhi} km for Delhi. Your own figure will differ by a few kilometers with the exact pickup point and any diversion. Map data &copy; OpenStreetMap contributors.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>How the expressway route runs</h2>
                        <ol className="border-t border-gray-200">
                            <li className="py-5 border-b border-gray-200">
                                <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">Delhi to Pari Chowk</h3>
                                <p className="mt-1.5">About 35 to 55 km, depending on the start. The last 25 km or so are on the Noida&ndash;Greater Noida Expressway. This is the part that Delhi traffic decides.</p>
                            </li>
                            <li className="py-5 border-b border-gray-200">
                                <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">The Yamuna Expressway</h3>
                                <p className="mt-1.5">About {expressway.usedForTajKm} km of its {expressway.km} km, past the {plazaList} toll plazas. No towns, no crossings.</p>
                            </li>
                            <li className="py-5 border-b border-gray-200">
                                <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">Into Agra</h3>
                                <p className="mt-1.5">About 20 km of ordinary roads from the expressway to the Taj Mahal.</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h2 className={h2}>The Yamuna Expressway in facts</h2>
                        <p>
                            All of these are from the <a href={src.expressway} rel="noopener" className={ext}>Yamuna Expressway Industrial Development Authority</a>, the Uttar Pradesh government body responsible for the road.
                        </p>
                        <ul className="mt-6 space-y-3 list-disc pl-6">
                            <li><strong className={strong}>Length and ends.</strong> {expressway.km} km, from {expressway.start} to {expressway.end}. It does not start in Delhi.</li>
                            <li><strong className={strong}>Road.</strong> {expressway.lanes} lanes, expandable to 8, access-controlled, concrete surface. Opened to the public on {expressway.opened}.</li>
                            <li><strong className={strong}>Speed limits.</strong> {expressway.lightVehicleLimitKmh} km/h for light motor vehicles and {expressway.heavyVehicleLimitKmh} km/h for heavy vehicles. The authority lists a speed monitoring system and cameras about every 5 km.</li>
                            <li><strong className={strong}>Toll plazas.</strong> {expressway.tollPlazas.map((p) => `${p.name} (kilometer ${p.kmStone})`).join(', ')}, each with electronic toll collection for vehicles with pre-paid tags.</li>
                            <li><strong className={strong}>Toll for a car.</strong> The authority&rsquo;s <a href={src.expresswayTolls} rel="noopener" className={ext}>toll table</a> showed ₹120 at Jewar, ₹155 at Mathura and ₹140 at Agra on {ROUTE_CHECKED_LABEL}. The table carries no date, so check it before you rely on it.</li>
                            <li><strong className={strong}>Help on the road.</strong> Emergency call boxes every 2 km, and a toll-free number, {expressway.tollFree}.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>How long the drive takes</h2>
                        <p>
                            We plan on <strong className={strong}>{driveTime}</strong> door to door by private car on the expressway. That is our own planning figure, not an official one.
                        </p>
                        <p className="mt-4">
                            Two official figures sit on either side of it. The <a href={src.agraHowToReach} rel="noopener" className={ext}>Agra district administration</a> says of both roads together: &ldquo;The drive time is {officialDriveTime}.&rdquo; That page was last updated in 2019. The <a href={src.authorityOverview} rel="noopener" className={ext}>expressway authority</a> gives {expressway.authorityMinutes} minutes for the expressway alone. At the {expressway.lightVehicleLimitKmh} km/h limit, the {expressway.usedForTajKm} km of expressway on the way to the Taj Mahal take at least {minutesAtLimit} minutes; the rest of the time is Delhi at one end and Agra at the other.
                        </p>
                        <p className="mt-4">
                            For a Taj Mahal sunrise, that means leaving Delhi in the middle of the night. See the <Link href="/taj-mahal-sunrise-tour" className="text-maroon-600 underline">sunrise tour</Link> and <Link href="/taj-mahal-opening-hours" className="text-maroon-600 underline">opening hours for any date</Link>.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Winter fog</h2>
                        <p>
                            December and January mornings can be foggy in Uttar Pradesh. The India Meteorological Department&rsquo;s <a href={src.fog} rel="noopener" className={ext}>bulletin of 4 December 2026</a> reported dense fog in parts of the state and listed the effect on transport in its own words: &ldquo;Difficult driving conditions with slower journey times.&rdquo; The expressway authority&rsquo;s advice to drivers reads &ldquo;Reduce speed during inclement weather conditions&rdquo;, and it uses overhead signs for weather and speed warnings.
                        </p>
                        <p className="mt-4">
                            We found no official notice of a fixed winter speed limit for the expressway, so we do not print one. On a foggy morning, allow more time than the figures above. More in <Link href="/blog/taj-mahal-winter-fog-what-to-expect" className="text-maroon-600 underline">what winter fog means for a Taj Mahal visit</Link>.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>The old highway through Mathura</h2>
                        <p>
                            Before the expressway, the road to Agra was the highway through Faridabad, Palwal and Mathura: the old NH 2, now part of NH 44 in the <a href={src.highwayList} rel="noopener" className={ext}>national highway list</a>. It is shorter, {highwayShort} to {highwayLong} km from the same five starting points, and it passes through towns. The expressway authority says the expressway was built to relieve it, describing the old road as one that &ldquo;runs through the heart of cities like Faridabad, Ballabgarh and Palwal&rdquo;.
                        </p>
                        <p className="mt-4">
                            It is the road to take when you want to stop in Mathura, which the official Taj Mahal site puts {officialKm.mathura} km from Agra.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Not by metro, and what about the train or bus</h2>
                        <p>
                            <strong className={strong}>Metro.</strong> There is no metro between the two cities. <a href={src.delhiMetro} rel="noopener" className={ext}>Delhi Metro</a> describes its network as reaching Noida, Ghaziabad, Gurgaon, Faridabad, Bahadurgarh and Ballabhgarh. <a href={src.agraMetroTimings} rel="noopener" className={ext}>Agra Metro</a> runs inside Agra, from Taj East Gate to Mankameshwar, with a first train at 06:00 and a last one at 22:00 on its timings page. It can take you around Agra, not to it.
                        </p>
                        <p className="mt-4">
                            <strong className={strong}>Train.</strong> The Gatimaan Express links Hazrat Nizamuddin station in Delhi with Agra Cantt. Its launch timetable, published by the <a href={src.gatimaanTimes} rel="noopener" className={ext}>Ministry of Railways in April 2016</a>, had it leave at 08:10 and arrive at 09:50, six days a week and not on Fridays. We could not open the railway timetable to confirm today&rsquo;s times, so check IRCTC or call 139 before you plan around it.
                        </p>
                        <p className="mt-4">
                            <strong className={strong}>Bus.</strong> Agra has two interstate bus terminals: Idgah Bus Stand, 8 km from the Taj Mahal, and ISBT, 12 km from it, according to the <a href={src.agraHowToReach} rel="noopener" className={ext}>district administration</a>. We could not confirm bus departure points in Delhi or journey times from an official source, so we do not print them.
                        </p>
                        <p className="mt-4">
                            For how the options compare for a day trip, see <Link href="/blog/delhi-to-agra-distance-and-travel-time" className="text-maroon-600 underline">Delhi to Agra: distance, drive time and train options</Link> and the <Link href="/delhi-to-agra-tour" className="text-maroon-600 underline">Delhi to Agra tour</Link> page.
                        </p>
                    </div>

                    <p className="text-sm text-gray-500 border-t border-gray-100 pt-6">
                        Sources, read on {ROUTE_CHECKED_LABEL}: Yamuna Expressway Industrial Development Authority (<a href={src.expressway} rel="noopener" className="underline">the expressway</a>, <a href={src.expresswayFeatures} rel="noopener" className="underline">salient features</a>, <a href={src.expresswayProvisions} rel="noopener" className="underline">provisions</a>, <a href={src.expresswayTolls} rel="noopener" className="underline">toll table</a>); the <a href={src.tajRoadDistances} rel="noopener" className="underline">official Taj Mahal site</a>; the <a href={src.agraHowToReach} rel="noopener" className="underline">Agra district administration</a>; the <a href={src.highwayList} rel="noopener" className="underline">national highway list</a>; the Press Information Bureau; Delhi Metro and Agra Metro; and the India Meteorological Department. Distances by starting point are our own measurement, as described above.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-28 bg-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-12 text-center">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {faqs.map((f) => (
                            <details key={f.q} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <summary className="cursor-pointer list-none px-6 sm:px-8 py-6 flex items-center justify-between gap-4 text-lg font-bold text-gray-900">
                                    <span>{f.q}</span>
                                    <span className="text-maroon-600 transition-transform group-open:rotate-45 text-2xl leading-none flex-shrink-0">+</span>
                                </summary>
                                <div className="px-6 sm:px-8 pb-8 -mt-2 text-gray-600 font-light leading-relaxed">{f.a}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Leave the driving to us.</h2>
                    <p className="text-white/80 font-light mb-8">Our same-day Agra tour from Delhi is a private air-conditioned car, an English-speaking guide and all monument entrance fees, from {planUsd(2001)} per adult.</p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <Link href="/same-day-agra-tour-from-delhi" className="flex items-center gap-3">See the same-day Agra tour <ArrowRight className="w-5 h-5" /></Link>
                    </Button>
                </div>
            </section>
            <TajTourLinks exclude="/same-day-agra-tour-from-delhi" />
        </main>
    );
}
