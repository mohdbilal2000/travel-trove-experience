import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/shared/PageHero';
import TajTourLinks from '@/components/shared/TajTourLinks';
import { TajDateChecker, TajNextDays, TajTodayStatus } from '@/components/taj/TajHoursLive';
import {
    MONTHS,
    OFFICIAL_HOURS_SOURCE,
    OFFICIAL_NIGHT_SOURCE,
    OFFICIAL_RULES_SOURCE,
    OFFICIAL_SOURCES_CHECKED,
    OFFICIAL_TICKETING_SOURCE,
    TAJ_LAT,
    TAJ_LON,
    agraToday,
    clock12,
    longDate,
    monthSummaries,
    parseIso,
    tajDays,
    upcomingHolidays,
} from '@/lib/tajHours';

// The date-by-date tables are rebuilt every hour; the browser then marks today and tomorrow.
export const revalidate = 3600;

const URL = 'https://www.guideindiatours.com/taj-mahal-opening-hours';

/** "6:20–6:40 AM", or a single time when both ends are the same. */
function range12(fromMin: number, toMin: number): string {
    if (fromMin === toMin) return clock12(fromMin);
    const from = clock12(fromMin);
    const to = clock12(toMin);
    return from.slice(-2) === to.slice(-2) ? `${from.slice(0, -3)}–${to}` : `${from} – ${to}`;
}

/** Official entry fees for a foreign visitor at the other Agra monuments, in rupees. */
const fridayMonuments = [
    { name: 'Agra Fort', friday: '₹600', otherDays: '₹650' },
    { name: 'Fatehpur Sikri', friday: '₹600', otherDays: '₹610' },
    { name: 'Itimad-ud-Daulah', friday: '₹300', otherDays: '₹310' },
    { name: 'Akbar’s Tomb, Sikandra', friday: '₹300', otherDays: '₹310' },
    { name: 'Mehtab Bagh', friday: '₹300', otherDays: '₹300' },
];

function buildPage() {
    const today = agraToday();
    const days = tajDays(today, 14);
    const nextOpen = days.find((d) => !d.isFriday)!;
    const months = monthSummaries({ y: today.y, m: today.m, d: 1 });
    const holidays = upcomingHolidays(today, 1);
    const fridayHolidays = upcomingHolidays(today, 2).filter((h) => h.isFriday).slice(0, 3);

    // The month that sits most fully at each extreme of the year (June, not the last days of May).
    const opensEarliest = months.reduce((a, b) => (b.opensLatestMin < a.opensLatestMin ? b : a));
    const opensLatest = months.reduce((a, b) => (b.opensEarliestMin > a.opensEarliestMin ? b : a));
    const closesEarliest = months.reduce((a, b) => (b.closesLatestMin < a.closesLatestMin ? b : a));
    const closesLatest = months.reduce((a, b) => (b.closesEarliestMin > a.closesEarliestMin ? b : a));

    const fridayHolidayText = fridayHolidays.length
        ? ` ${fridayHolidays.map((h) => `${h.name} ${h.y}`).join(' and ')} ${fridayHolidays.length > 1 ? 'fall' : 'falls'} on a Friday, so the Taj Mahal is closed on ${fridayHolidays.length > 1 ? 'those days' : 'that day'}.`
        : '';

    const faqs = [
        {
            q: 'What time does the Taj Mahal open?',
            a: `The gates open 30 minutes before sunrise. Across the year that is between about ${clock12(opensEarliest.opensEarliestMin)} in ${opensEarliest.month} and about ${clock12(opensLatest.opensLatestMin)} in ${opensLatest.month}. On ${longDate(nextOpen)} the gates open at about ${clock12(nextOpen.opensMin)}.`,
        },
        {
            q: 'What time does the Taj Mahal close?',
            a: `It closes 30 minutes before sunset: between about ${clock12(closesEarliest.closesEarliestMin)} in ${closesEarliest.month} and about ${clock12(closesLatest.closesLatestMin)} in ${closesLatest.month}. On ${longDate(nextOpen)} it closes at about ${clock12(nextOpen.closesMin)}.`,
        },
        {
            q: 'Is the Taj Mahal closed on Fridays?',
            a: 'Yes. The Taj Mahal is closed every Friday for general viewing, all year round. It is open on the other six days of the week.',
        },
        {
            q: 'Why is the Taj Mahal closed on Fridays?',
            a: 'The official visitor site says only that the Taj Mahal is closed on Fridays for general viewing. The complex includes a mosque on its western side and Friday is the day of the weekly congregational prayer, which is the reason usually given for the closure.',
        },
        {
            q: 'Is the Taj Mahal open on Saturday and Sunday?',
            a: 'Yes. The Taj Mahal is open on Saturday, Sunday, Monday, Tuesday, Wednesday and Thursday, with the same sunrise-based hours. Friday is the only day it is closed.',
        },
        {
            q: 'Is the Taj Mahal open on public holidays such as 26 January, 15 August and 2 October?',
            a: `Yes, unless the holiday falls on a Friday. The official site states that the Taj Mahal remains closed only on Fridays and is open on other days.${fridayHolidayText}`,
        },
        {
            q: 'Is the Taj Mahal open today?',
            a: 'It is open today unless today is a Friday in India. The table at the top of this page shows the opening and closing time in Agra for today, tomorrow and the next two weeks.',
        },
        {
            q: 'What time is the last entry to the Taj Mahal?',
            a: 'Ticket counters at the gates close 45 minutes before sunset and the monument closes 30 minutes before sunset, so plan to be inside well before then.',
        },
        {
            q: 'When do the Taj Mahal ticket counters open?',
            a: 'The ticket counters at the East Gate and the West Gate open one hour before sunrise and close 45 minutes before sunset. Tickets can also be bought online.',
        },
        {
            q: 'Is the Taj Mahal open at night?',
            a: 'Only for night viewing, which the official site lists on five nights a month: the full moon night and the two nights before and after it, between 8:00 PM and 11:59 PM, in batches of up to 50 people for half an hour each. There is no night viewing on Fridays or during the month of Ramzan.',
        },
    ];

    return { days, months, holidays, faqs, opensEarliest, opensLatest, closesEarliest, closesLatest };
}

export function generateMetadata(): Metadata {
    const year = agraToday().y;
    const title = `Taj Mahal Opening Hours ${year}: Today’s Timings, Closed Fridays`;
    const description = 'Open Saturday to Thursday from 30 minutes before sunrise to 30 minutes before sunset. Closed every Friday. See the times for today, tomorrow or any date.';
    return {
        title,
        description,
        alternates: {
            canonical: URL,
            languages: { en: URL, 'x-default': URL },
        },
        openGraph: { title, description, url: URL, type: 'article' },
        twitter: { card: 'summary_large_image', title, description },
    };
}

const h2 = 'text-3xl md:text-4xl font-display font-bold text-gray-900 mb-5';
const sourceLink = 'underline decoration-gray-300 underline-offset-4 hover:text-maroon-600';

export default function OpeningHours() {
    const { days, months, holidays, faqs, opensEarliest, opensLatest, closesEarliest, closesLatest } = buildPage();
    const checked = parseIso(OFFICIAL_SOURCES_CHECKED)!;
    const checkedLabel = `${checked.d} ${MONTHS[checked.m - 1]} ${checked.y}`;

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'TouristAttraction',
            '@id': 'https://www.guideindiatours.com/taj-mahal-guide#taj-mahal',
            name: 'Taj Mahal',
            sameAs: ['https://www.tajmahal.gov.in/', 'https://whc.unesco.org/en/list/252/'],
            address: { '@type': 'PostalAddress', addressLocality: 'Agra', addressRegion: 'Uttar Pradesh', postalCode: '282001', addressCountry: 'IN' },
            geo: { '@type': 'GeoCoordinates', latitude: TAJ_LAT, longitude: TAJ_LON },
            publicAccess: true,
            isAccessibleForFree: false,
            openingHoursSpecification: days.map((d) => ({
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: `https://schema.org/${d.weekday}`,
                validFrom: d.iso,
                validThrough: d.iso,
                opens: d.isFriday ? '00:00' : d.opens,
                closes: d.isFriday ? '00:00' : d.closes,
                ...(d.isFriday ? { description: 'Closed on Fridays for general viewing' } : {}),
            })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: 'Taj Mahal Opening Hours',
            inLanguage: 'en',
            about: { '@id': 'https://www.guideindiatours.com/taj-mahal-guide#taj-mahal' },
            publisher: { '@id': 'https://www.guideindiatours.com/#organization' },
            lastReviewed: OFFICIAL_SOURCES_CHECKED,
            citation: [OFFICIAL_HOURS_SOURCE, OFFICIAL_TICKETING_SOURCE, OFFICIAL_RULES_SOURCE, OFFICIAL_NIGHT_SOURCE],
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['main h2', 'main details'] },
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <main className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <PageHero
                breadcrumbs={[{ label: 'Taj Mahal Guide', href: '/taj-mahal-guide' }, { label: 'Opening Hours' }]}
                badge={`Checked ${checkedLabel}`}
                title="Taj Mahal Opening Hours"
                subtitle="Open Saturday to Thursday, from 30 minutes before sunrise to 30 minutes before sunset. Closed every Friday."
            />

            <section className="py-10 md:py-12 bg-ivory-100" aria-labelledby="today-heading">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-sm">
                        <TajTodayStatus serverDay={days[0]} />
                        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 border-t border-gray-100 pt-7 text-gray-700">
                            <div>
                                <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Open</dt>
                                <dd className="mt-1 text-gray-900 font-medium">Saturday to Thursday</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Closed</dt>
                                <dd className="mt-1 text-gray-900 font-medium">Every Friday</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Gates</dt>
                                <dd className="mt-1">30 minutes before sunrise until 30 minutes before sunset</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Gate ticket counters</dt>
                                <dd className="mt-1">One hour before sunrise until 45 minutes before sunset</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="container mx-auto px-4 max-w-3xl space-y-14 text-lg text-gray-600 leading-relaxed">
                    <div>
                        <h2 className={h2}>The next 14 days</h2>
                        <p className="mb-6">
                            The Taj Mahal has no fixed clock times. The official rule ties the gates to the sun, so the hours move a little every day. Here they are, date by date.
                        </p>
                        <TajNextDays days={days} />
                        <p className="mt-4 text-sm text-gray-500">
                            Times are worked out from sunrise and sunset in Agra and rounded to five minutes. Gate staff work to the day’s official sunrise, so allow a few minutes either way.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Check any date</h2>
                        <p className="mb-6">Planning ahead? Pick the day you will be in Agra.</p>
                        <TajDateChecker />
                    </div>

                    <div>
                        <h2 className={h2}>Hours by month</h2>
                        <p className="mb-6">
                            Over a year the gates open between about {clock12(opensEarliest.opensEarliestMin)} in {opensEarliest.month} and about {clock12(opensLatest.opensLatestMin)} in {opensLatest.month}, and close between about {clock12(closesEarliest.closesEarliestMin)} in {closesEarliest.month} and about {clock12(closesLatest.closesLatestMin)} in {closesLatest.month}.
                        </p>
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Taj Mahal opening hours by month">
                            <table className="w-full text-left text-base">
                                <thead>
                                    <tr className="border-b border-gray-100 text-[11px] font-black uppercase tracking-widest text-gray-500">
                                        <th scope="col" className="py-3 pl-5 pr-3">Month</th>
                                        <th scope="col" className="py-3 pr-3">Gates open</th>
                                        <th scope="col" className="py-3 pr-3">Gates close</th>
                                        <th scope="col" className="py-3 pr-5 hidden sm:table-cell">Closed Fridays</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {months.map((m) => (
                                        <tr key={`${m.year}-${m.month}`} className="border-b border-gray-50 last:border-0">
                                            <th scope="row" className="py-3 pl-5 pr-3 font-semibold text-gray-900 whitespace-nowrap">
                                                <span className="sm:hidden">{m.month.slice(0, 3)} {m.year}</span>
                                                <span className="hidden sm:inline">{m.month} {m.year}</span>
                                            </th>
                                            <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">{range12(m.opensEarliestMin, m.opensLatestMin)}</td>
                                            <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">{range12(m.closesEarliestMin, m.closesLatestMin)}</td>
                                            <td className="py-3 pr-5 text-gray-500 whitespace-nowrap hidden sm:table-cell">{m.fridays.join(', ')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h2 className={h2}>Which days is it open?</h2>
                        <p>
                            <strong className="text-gray-900">Every day except Friday.</strong> Saturday and Sunday are normal opening days, and so are Monday to Thursday. The official site puts it plainly: the Taj Mahal “remains closed only on Fridays, other weekdays it is always open.”
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Why is the Taj Mahal closed on Fridays?</h2>
                        <p>
                            The official visitor site says only that the Taj Mahal is “closed on Fridays for general viewing.” The complex includes a mosque on its western side, and Friday is the day of the weekly congregational prayer; that is the reason usually given. For a visitor the result is simple: no tourist entry on a Friday, in any season.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Public holidays</h2>
                        <p className="mb-6">A public holiday does not close the Taj Mahal. Only a Friday does, so check which weekday the holiday falls on.</p>
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Taj Mahal on upcoming public holidays">
                            <table className="w-full text-left text-base">
                                <thead>
                                    <tr className="border-b border-gray-100 text-[11px] font-black uppercase tracking-widest text-gray-500">
                                        <th scope="col" className="py-3 pl-5 pr-3">Holiday</th>
                                        <th scope="col" className="py-3 pr-3">Date</th>
                                        <th scope="col" className="py-3 pr-5 hidden sm:table-cell">Taj Mahal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {holidays.map((h) => (
                                        <tr key={h.iso} className="border-b border-gray-50 last:border-0">
                                            <th scope="row" className="py-3 pl-5 pr-3 font-semibold text-gray-900">{h.name}</th>
                                            <td className="py-3 pr-3 text-gray-700">
                                                <time dateTime={h.iso}>{longDate(h)}</time>
                                                <span className={`block sm:hidden mt-0.5 text-sm ${h.isFriday ? 'font-semibold text-maroon-600' : 'text-gray-500'}`}>
                                                    {h.isFriday ? 'Closed (Friday)' : `Open, about ${range12(h.opensMin, h.closesMin)}`}
                                                </span>
                                            </td>
                                            <td className={`py-3 pr-5 whitespace-nowrap hidden sm:table-cell ${h.isFriday ? 'font-semibold text-maroon-600' : 'text-gray-700'}`}>
                                                {h.isFriday ? 'Closed (Friday)' : `Open, about ${range12(h.opensMin, h.closesMin)}`}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h2 className={h2}>If Friday is your only day in Agra</h2>
                        <p className="mb-6">
                            The other monuments in Agra stay open through the week, Friday included. These are the official entry fees for a foreign visitor; children under 15 enter free.
                        </p>
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Agra monuments open on Fridays">
                            <table className="w-full text-left text-base">
                                <thead>
                                    <tr className="border-b border-gray-100 text-[11px] font-black uppercase tracking-widest text-gray-500">
                                        <th scope="col" className="py-3 pl-5 pr-3">Monument</th>
                                        <th scope="col" className="py-3 pr-3">On a Friday</th>
                                        <th scope="col" className="py-3 pr-5">Other days</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {fridayMonuments.map((m) => (
                                        <tr key={m.name} className="border-b border-gray-50 last:border-0">
                                            <th scope="row" className="py-3 pl-5 pr-3 font-semibold text-gray-900">{m.name}</th>
                                            <td className="py-3 pr-3 text-gray-700">{m.friday}</td>
                                            <td className="py-3 pr-5 text-gray-700">{m.otherDays}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-5">
                            Then see the Taj Mahal on Saturday morning. Our <Link href="/agra-tours" className="text-maroon-600 underline underline-offset-4">Agra tours</Link> can be arranged in that order.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Tickets and last entry</h2>
                        <p>
                            Tickets are sold at the East Gate and the West Gate from one hour before sunrise until 45 minutes before sunset, and the monument closes 30 minutes before sunset. The South Gate is exit only at present. Foreign and Indian visitors queue separately. Buying online takes ₹50 off a foreign visitor’s ticket. Prices and booking steps are on our <Link href="/taj-mahal-tickets" className="text-maroon-600 underline underline-offset-4">Taj Mahal tickets</Link> page.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Getting to the gates</h2>
                        <p>
                            No polluting vehicles are allowed within 500 meters of the Taj Mahal. Parking is at Shilpgram for the East Gate and at Amrood ka Teela for the West Gate, and battery buses and golf carts run from there to the gates. The ride is included in the foreign, SAARC and BIMSTEC ticket; Indian citizens pay ₹25. On our private tours the guide helps with tickets, shoe covers and the battery shuttle where applicable.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Night viewing</h2>
                        <p>
                            The official site lists night viewing on five nights a month: the full moon night and the two nights before and after it. Sessions run between 8:00 PM and 11:59 PM in eight batches of up to 50 people, half an hour each. Visitors report at Shilpgram half an hour before their slot for security checks and carry ID. There is no night viewing on Fridays or during the month of Ramzan. Dates and tickets are on the <a href={OFFICIAL_NIGHT_SOURCE} rel="noopener" className="text-maroon-600 underline underline-offset-4">official night viewing page</a>.
                        </p>
                    </div>

                    <p className="text-sm text-gray-500 border-t border-gray-100 pt-6">
                        Rules, gates, fees and parking are from the official Taj Mahal site of the Department of Tourism, Government of Uttar Pradesh:{' '}
                        <a href={OFFICIAL_HOURS_SOURCE} rel="noopener" className={sourceLink}>visiting hours</a>,{' '}
                        <a href={OFFICIAL_TICKETING_SOURCE} rel="noopener" className={sourceLink}>ticketing</a> and{' '}
                        <a href={OFFICIAL_RULES_SOURCE} rel="noopener" className={sourceLink}>information for tourists</a>, read on {checkedLabel}. Sunrise and sunset are calculated for the monument’s location and agree with US Naval Observatory tables to within a minute. Fees and rules can change, so confirm on the official site before you travel.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-10 text-center">Questions about Taj Mahal hours</h2>
                    <div className="space-y-4">
                        {faqs.map((f) => (
                            <details key={f.q} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <summary className="cursor-pointer list-none px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 text-lg font-bold text-gray-900">
                                    <span>{f.q}</span>
                                    <span className="text-maroon-600 transition-transform group-open:rotate-45 text-2xl leading-none flex-shrink-0" aria-hidden="true">+</span>
                                </summary>
                                <div className="px-6 md:px-8 pb-7 -mt-1 text-gray-600 leading-relaxed">{f.a}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 band-cta text-white text-center">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">See it at sunrise with a private guide</h2>
                    <p className="text-white/80 mb-8">
                        Tell us your dates and we will plan the Taj Mahal for a day it is open, with the other Agra monuments around it.
                    </p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <Link href="/taj-mahal-sunrise-tour" className="flex items-center gap-3">Taj Mahal Sunrise Tour <ArrowRight className="w-5 h-5" /></Link>
                    </Button>
                </div>
            </section>
            <TajTourLinks exclude="/taj-mahal-sunrise-tour" />
        </main>
    );
}
