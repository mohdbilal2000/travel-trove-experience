import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/shared/PageHero';
import TajTourLinks from '@/components/shared/TajTourLinks';

// Everything on this page was read from the official sites and the booking portal on the date below.
// Nothing was typed into the portal and no payment was made, so the page stops where the portal asks
// for personal details. When you re-check the portal, update CHECKED and the facts together.
const CHECKED = '10 December 2026';
const CHECKED_ISO = '2026-12-10';
const PAGE_URL = 'https://www.guideindiatours.com/taj-mahal-online-ticket-booking';

const SOURCES = {
    fees: 'https://www.tajmahal.gov.in/visiting-hours.aspx',
    ticketing: 'https://www.tajmahal.gov.in/ticketing.aspx',
    district: 'https://agra.nic.in/tourist-place/tajmahal/',
    refundPolicy: 'https://asi.nic.in/admin/whatsnew/download/917',
    ondc: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2211862',
};

export const metadata: Metadata = {
    title: 'Book Taj Mahal Tickets Online: Official ASI E-Ticket Steps',
    description: 'The official ASI e-ticket portal for the Taj Mahal, screen by screen: the working address, slots, ID, the 7-day window, prices, refunds. Checked 10 Dec 2026.',
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Book Taj Mahal Tickets Online',
        description: 'The official ASI e-ticket portal, screen by screen, as it worked on 10 December 2026.',
        url: PAGE_URL,
        type: 'article',
        images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }],
    },
};

const quickFacts = [
    { term: 'Official address', detail: 'asi.payumoney.com. It now forwards to eticket.webfront.in/asi.' },
    { term: 'Quick Booking for the Taj', detail: 'asi.payumoney.com/quick/taj. The shorter /quick address does not open.' },
    { term: 'Foreign visitor, online', detail: '₹1,050, plus ₹200 if you want to enter the main mausoleum.' },
    { term: 'Time slots', detail: 'Forenoon (valid till 12:00 PM) or afternoon (valid till 4:40 PM).' },
    { term: 'How far ahead', detail: 'Visit dates up to 7 days ahead, when we checked.' },
    { term: 'Fridays', detail: 'The Taj Mahal is closed. No tickets.' },
    { term: 'Refunds', detail: 'None once the ticket is issued. No changes either.' },
];

const formAsks = [
    { title: 'A visit date and a slot', text: 'The slot is either “forenoon” or “afternoon”.' },
    { title: 'Your nationality category', text: '“Indian”, “Foreigner”, “SAARC” or “BIMSTEC”. Pick this first: in Quick Booking the other buttons only answer with an error asking for your nationality until you do.' },
    { title: 'Adults, children and names', text: 'An “Add Adult” and an “Add Child” button, and a name for each adult. The portal’s settings allowed up to 5 adults and 3 children in one booking when we checked.' },
    { title: 'One identity document', text: 'Choose “Passport”, “Pan Card”, “Driving License”, “Voter Card” or “Others”, then type its number. The Passport box took exactly 8 characters and the Others box 6 to 12. Count the characters in your passport number before you start: if it is not 8, it will not go into the Passport box as the form stood. We found no official instruction for that case.' },
    { title: 'A contact', text: 'An email address on the main booking screens. Quick Booking asks for a phone number instead, and its box takes 10 digits at most.' },
];

const steps = [
    { title: 'Open asi.payumoney.com', text: 'The address forwards to eticket.webfront.in/asi and shows a screen headed “Select Monument(s)”. The menu has three items: “New Bookings”, “Regenerate Tickets” and “Refund Policy”.' },
    { title: 'Tick “Taj Mahal”', text: 'Under “City”, “Agra” is first and already selected. Under “Monuments”, tick “Taj Mahal”. Agra lists eight monuments and you can tick more than one.' },
    { title: 'Choose with or without the mausoleum', text: 'In the basket, pick “Tajmahal Only” or “Tajmahal with Mausoleum”. The second adds the ₹200 entry to the main mausoleum, where the cenotaphs are.' },
    { title: 'Pick the date', text: 'Click “Visit Date”. Past days and Fridays are grayed out.' },
    { title: 'Pick the slot', text: 'Under “Visit Time” choose “forenoon” or “afternoon”. The screen then reads “valid till 12:00 PM” or “valid till 04:40 PM”, and shows “Tickets Available” with a number.' },
    { title: 'Go to the details screen', text: 'On a phone there is a “Proceed” button. On a wide screen the same step is a right-arrow.' },
    { title: 'Enter the details', text: 'Choose the nationality, add adults and children, type each adult’s name, choose the ID and type its number, enter your email and tick the “I’m not a robot” box.' },
    { title: 'Check the summary, then pay', text: 'A “Summary” table lists the monument, adults, children, visit date and amount. The last button is “Proceed To Pay”. We stopped here.' },
];

const prices = [
    { label: 'Foreign visitor', gate: '₹1,100', online: '₹1,050', mausoleum: '₹200' },
    { label: 'SAARC / BIMSTEC', gate: '₹540', online: '₹535', mausoleum: '₹200' },
    { label: 'Indian citizen', gate: '₹50', online: '₹45', mausoleum: '₹200' },
    { label: 'Child under 15', gate: 'Free', online: 'Free', mausoleum: '—' },
];

const notStated = [
    { title: 'Print or phone', text: 'Whether the ticket must be printed or can be shown on a phone screen.' },
    { title: 'Hours inside', text: 'A time limit inside the monument in hours. The portal prints only “valid till”, and the official site tells visitors to stay “as per the directions mentioned on tickets”.' },
    { title: 'A ticket for a child', text: 'Whether a child under 15 needs a free ticket of their own. Entry is free under 15 and the form has an “Add Child” button; no rule is printed.' },
    { title: 'Payment methods', text: 'Which cards or wallets are accepted, and whether a card issued outside India goes through. Before the payment page the only clue is a PayU mark.' },
    { title: 'A helpline', text: 'A phone number for ticket problems. ASI’s refund policy gives one email address, eticketing.asi@gmail.com, and no phone.' },
];

const faqs = [
    { q: 'What is the official website to book Taj Mahal tickets online?', a: `Government pages name asi.payumoney.com: the official Taj Mahal site (tajmahal.gov.in) and the Agra district administration both point to it. When we opened it on ${CHECKED} it forwarded to eticket.webfront.in/asi, a page carrying the logos of the Ministry of Culture, the Archaeological Survey of India and Canara Bank. A second government portal, asi.paygov.org.in, is named for online tickets on the Agra district site and is the one the official Taj Mahal site links for night viewing tickets.` },
    { q: 'Is asiagracircle.in a ticket booking site?', a: `It is the website of the Archaeological Survey of India’s Agra Circle office, and the official Taj Mahal site names it for tickets. When we checked on ${CHECKED} it sold nothing itself: its “Online Ticket Booking” menu item is a link to asi.payumoney.com, so both names lead to the same portal.` },
    { q: 'Why does asi.payumoney.com/quick not open?', a: `That address needs the monument at the end. On ${CHECKED} asi.payumoney.com/quick answered “Cannot GET /quick”, while asi.payumoney.com/quick/taj opened the one-page form titled “Quick Booking - Taj Mahal”.` },
    { q: 'How many days in advance can I book Taj Mahal tickets online?', a: `When we checked on ${CHECKED} the portal accepted visit dates up to 17 December, seven days ahead, and answered “Max booking date is 17/12/2026” for anything later. The page does not print this as a rule, so it can change.` },
    { q: 'Can I book the main mausoleum online?', a: 'Yes. The main booking screen offers “Tajmahal Only” or “Tajmahal with Mausoleum”, and Quick Booking offers “Taj Mahal” or “Taj & Mausoleum”. The mausoleum is an additional ₹200 for every visitor category.' },
    { q: 'Is the online Taj Mahal ticket cheaper than the gate ticket?', a: 'Slightly. The official Taj Mahal site says an online ticket costs ₹50 less for a foreign visitor and ₹5 less for an Indian visitor. A foreign visitor pays ₹1,050 instead of ₹1,100, plus ₹200 for the main mausoleum if chosen.' },
    { q: 'Can I cancel or change an online Taj Mahal ticket?', a: 'No. The portal’s terms say “Entry Fee is not refundable” and “E-ticket cancellations are not permitted”, and ASI’s refund policy says it does not allow modifications or cancellations after the ticket has been generated. If money is deducted and no ticket is generated, the same policy says the amount is refunded automatically, with the refund started within 3 to 7 working days.' },
    { q: 'What ID do I need for an online Taj Mahal ticket?', a: 'The form asks for one identity document, chosen from Passport, Pan Card, Driving License, Voter Card or Others, and its number. The portal’s terms say the visitor is required to show photo identity proof in original at the entry to the monument, so carry the document you named.' },
    { q: 'Can I book a Taj Mahal ticket for a Friday?', a: 'No. The Taj Mahal is closed every Friday. The main booking calendar grays Fridays out. The Quick Booking calendar did not gray out a Friday when we checked, so look at the weekday of your date yourself.' },
];

const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Book Taj Mahal Tickets Online: the official ASI e-ticket portal, step by step',
        author: { '@id': 'https://www.guideindiatours.com/#organization' },
        publisher: { '@id': 'https://www.guideindiatours.com/#organization' },
        url: PAGE_URL,
        datePublished: CHECKED_ISO,
        dateModified: CHECKED_ISO,
        about: { '@id': 'https://www.guideindiatours.com/taj-mahal-guide#taj-mahal' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to book a Taj Mahal ticket on the official ASI portal',
        description: `The booking screens of the official ASI e-ticket portal, as observed on ${CHECKED}.`,
        step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title.replace(/[“”]/g, '"'), text: s.text })),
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
const numeral = 'font-serif text-3xl md:text-4xl text-gold-700 leading-none w-11 md:w-14 shrink-0 tabular-nums';

export default function TajMahalOnlineTicketBooking() {
    return (
        <main className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <PageHero
                breadcrumbs={[{ label: 'Taj Mahal Guide', href: '/taj-mahal-guide' }, { label: 'Tickets', href: '/taj-mahal-tickets' }, { label: 'Book online' }]}
                badge={`Checked ${CHECKED}`}
                title="Book Taj Mahal Tickets Online"
                subtitle={`The official ASI e-ticket portal, screen by screen, as it worked when we went through it on ${CHECKED}.`}
            />

            <section className="py-12 bg-ivory-100" aria-labelledby="quick-answer">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 md:p-10 shadow-sm">
                        <p className="text-[11px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-maroon-600 mb-4">Quick Answer</p>
                        <h2 id="quick-answer" className="text-2xl font-display font-bold mb-4 text-gray-900">The short version</h2>
                        <p className="text-gray-600 font-light leading-relaxed mb-6">
                            Type <a href="https://asi.payumoney.com" rel="noopener" className={ext}>asi.payumoney.com</a>, the address the government sites print. Tick Agra and Taj Mahal, choose a date and a forenoon or afternoon slot, enter each adult&rsquo;s name and one ID number, and pay. The ticket cannot be refunded or changed afterward.
                        </p>
                        <dl className="divide-y divide-gray-100 border-t border-gray-100">
                            {quickFacts.map((f) => (
                                <div key={f.term} className="py-3.5 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                                    <dt className="text-sm font-bold text-gray-900">{f.term}</dt>
                                    <dd className="mt-1 sm:mt-0 text-gray-600 font-light break-words">{f.detail}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="text-xs text-gray-500 mt-6">
                            We read the portal and the official pages on {CHECKED}. We did not type personal details or pay, so nothing here describes the payment page. Portals change: if a screen looks different from this page, trust the screen.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 max-w-3xl space-y-16 text-lg text-gray-600 font-light leading-relaxed">
                    <div>
                        <h2 className={h2}>Which address is the real one</h2>
                        <p>
                            Government pages still print <strong className="font-semibold text-gray-900">asi.payumoney.com</strong>. The <a href={SOURCES.fees} rel="noopener" className={ext}>official Taj Mahal site</a> names &ldquo;asi.payumoney.com &amp; www.asiagracircle.in&rdquo; for e-tickets, for foreign and Indian visitors alike.
                        </p>
                        <p className="mt-4">
                            When we opened asi.payumoney.com on {CHECKED} it forwarded to <strong className="font-semibold text-gray-900">eticket.webfront.in/asi</strong>, a page titled &ldquo;Heritage Monuments of India&rdquo; with the logos of the Ministry of Culture, the Archaeological Survey of India and Canara Bank, and a PayU mark. So if your address bar changes after you type the official address, that is what the official address does today. We found no government page that explains the change, which is a good reason to start from the address the government prints and not from a search result or an advertisement.
                        </p>
                        <ul className="mt-6 space-y-3 list-disc pl-6">
                            <li><strong className="font-semibold text-gray-900">asiagracircle.in</strong> is the website of ASI&rsquo;s Agra Circle office. It sells nothing itself: its &ldquo;Online Ticket Booking&rdquo; menu item is a link to asi.payumoney.com.</li>
                            <li><strong className="font-semibold text-gray-900">asi.payumoney.com/quick</strong> is a dead address. It answered &ldquo;Cannot GET /quick&rdquo;. Quick Booking needs the monument at the end: <a href="https://asi.payumoney.com/quick/taj" rel="noopener" className={ext}>asi.payumoney.com/quick/taj</a>.</li>
                            <li><strong className="font-semibold text-gray-900">asi.paygov.org.in</strong> is a second government portal. The <a href={SOURCES.district} rel="noopener" className={ext}>Agra district administration&rsquo;s Taj Mahal page</a> (updated 9 July 2026) gives it for online tickets, and the official Taj Mahal site links it for night viewing. We did not go through its booking screens.</li>
                            <li><strong className="font-semibold text-gray-900">Apps.</strong> A <a href={SOURCES.ondc} rel="noopener" className={ext}>government press release of 6 January 2026</a> says ASI tickets for over 170 monuments and museums are also sold through apps on the ONDC network, with the same online discount. It does not name the Taj Mahal, and we have not tested those apps.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>What the form asks for</h2>
                        <ul className="border-t border-gray-200">
                            {formAsks.map((a) => (
                                <li key={a.title} className="py-5 border-b border-gray-200">
                                    <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">{a.title}</h3>
                                    <p className="mt-1.5">{a.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>Booking, step by step</h2>
                        <ol className="border-t border-gray-200">
                            {steps.map((s, i) => (
                                <li key={s.title} className="flex gap-5 md:gap-6 py-6 border-b border-gray-200">
                                    <span aria-hidden="true" className={numeral}>{String(i + 1).padStart(2, '0')}</span>
                                    <div className="min-w-0">
                                        <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">{s.title}</h3>
                                        <p className="mt-1.5">{s.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-6">
                            We did not enter personal details or pay, so we cannot describe the payment page, or how the ticket reaches you, from our own check. What the portal does show is a &ldquo;Regenerate Tickets&rdquo; page that sends tickets again if you give the monument, the visit date and the email address used, or the transaction ID. Keep both.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Quick Booking: the one-page form</h2>
                        <p>
                            <a href="https://asi.payumoney.com/quick/taj" rel="noopener" className={ext}>asi.payumoney.com/quick/taj</a> puts everything on one page: date, slot, nationality, &ldquo;Taj Mahal&rdquo; or &ldquo;Taj &amp; Mausoleum&rdquo;, visitors, ID, phone number, then &ldquo;Proceed&rdquo;. It is quicker, and it has three quirks worth knowing before you rely on it.
                        </p>
                        <ul className="mt-6 space-y-3 list-disc pl-6">
                            <li><strong className="font-semibold text-gray-900">It wants a phone number of 10 digits at most.</strong> The main screens ask for an email address instead, which is simpler if your phone number is not an Indian one.</li>
                            <li><strong className="font-semibold text-gray-900">Its calendar did not gray out a Friday.</strong> It offered Friday 11 December and showed tickets available for it, although the Taj Mahal is closed on Fridays. Check the weekday yourself.</li>
                            <li><strong className="font-semibold text-gray-900">It can say it is closed.</strong> When our browser&rsquo;s clock read 7:05 PM it answered &ldquo;Booking Closed&rdquo; and &ldquo;Can&rsquo;t book tickets after 04:40 pm&rdquo;, although the visit we had chosen was on a later day. The main screens let us continue ten minutes afterward. If Quick Booking says it is closed, use the main screens.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>Slots, dates and how far ahead</h2>
                        <p>
                            There are two slots. With &ldquo;forenoon&rdquo; the screen reads &ldquo;valid till 12:00 PM&rdquo;; with &ldquo;afternoon&rdquo; it reads &ldquo;valid till 04:40 PM&rdquo;. The form does not print when a slot starts. The monument itself opens 30 minutes before sunrise: see <Link href="/taj-mahal-opening-hours" className="text-maroon-600 underline">opening hours for any date</Link>.
                        </p>
                        <p className="mt-4">
                            Next to the slot the portal shows &ldquo;Tickets Available&rdquo; with a live number. For Saturday 12 December it showed just under 30,000 in each slot. For the same day, checked at about 4:45 PM India time, it showed 0.
                        </p>
                        <p className="mt-4">
                            On {CHECKED} the portal refused every visit date after 17 December with the message &ldquo;Max booking date is 17/12/2026&rdquo;. That is seven days ahead. The page does not print it as a rule, so treat it as what we saw, not as a published limit.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>What it costs online</h2>
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Taj Mahal ticket prices at the gate and online">
                            <table className="w-full text-left text-base">
                                <thead>
                                    <tr className="border-b border-gray-200 text-[11px] font-black uppercase tracking-normal sm:tracking-widest text-gray-500">
                                        <th className="py-3 px-2.5 sm:px-4">Category</th>
                                        <th className="py-3 px-2.5 sm:px-4">Gate</th>
                                        <th className="py-3 px-2.5 sm:px-4">Online</th>
                                        <th className="py-3 px-2.5 sm:px-4">Mausoleum</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-700">
                                    {prices.map((p) => (
                                        <tr key={p.label} className="border-b border-gray-50 last:border-0">
                                            <td className="py-3.5 px-2.5 sm:px-4 font-semibold text-gray-900">{p.label}</td>
                                            <td className="py-3.5 px-2.5 sm:px-4">{p.gate}</td>
                                            <td className="py-3.5 px-2.5 sm:px-4 font-bold">{p.online}</td>
                                            <td className="py-3.5 px-2.5 sm:px-4">{p.mausoleum}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-6">
                            Gate prices, the free entry for children under 15 and the online discount (₹50 for a foreign visitor, ₹5 for an Indian visitor) are from the <a href={SOURCES.fees} rel="noopener" className={ext}>official Taj Mahal site</a>. The online figures are the ones in the booking portal&rsquo;s own price list on {CHECKED}. The mausoleum fee is optional and the same for everyone. For the full picture, including Agra Fort and night viewing, see <Link href="/taj-mahal-tickets" className="text-maroon-600 underline">Taj Mahal ticket prices</Link>.
                        </p>
                    </div>

                    <div>
                        <h2 className={h2}>Refunds, mistakes and missing tickets</h2>
                        <p>The portal&rsquo;s terms are five lines. The three that matter to a visitor:</p>
                        <ul className="mt-4 space-y-2 list-disc pl-6">
                            <li>&ldquo;Entry Fee is not refundable.&rdquo;</li>
                            <li>&ldquo;E-ticket cancellations are not permitted.&rdquo;</li>
                            <li>&ldquo;Visitor shall be required to show photo identity proof in original at the entry to the monument.&rdquo;</li>
                        </ul>
                        <p className="mt-6">
                            ASI&rsquo;s <a href={SOURCES.refundPolicy} rel="noopener" className={ext}>e-ticketing refund policy</a> adds the detail:
                        </p>
                        <ul className="mt-4 space-y-3 list-disc pl-6">
                            <li><strong className="font-semibold text-gray-900">Money taken, no ticket.</strong> The amount is refunded automatically to the original payment method, and the refund is started within 3 to 7 working days. If nothing arrives after 7 working days, email eticketing.asi@gmail.com with the transaction details.</li>
                            <li><strong className="font-semibold text-gray-900">Wrong date or wrong name.</strong> No refund and no change once the ticket is generated, &ldquo;even in the case of cancellation, change of plans, or incorrect booking details&rdquo;. Check the summary before you pay.</li>
                            <li><strong className="font-semibold text-gray-900">Monument closed unexpectedly.</strong> Email the same address with proof of purchase for a full refund.</li>
                            <li><strong className="font-semibold text-gray-900">Deadline.</strong> The policy says requests must be raised within 30 days of the transaction date.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>What no official page says</h2>
                        <p>We looked for each of these on the portal and on the official sites, and found nothing. We would rather tell you that than guess.</p>
                        <ul className="mt-6 border-t border-gray-200">
                            {notStated.map((n) => (
                                <li key={n.title} className="py-4 border-b border-gray-200">
                                    <strong className="font-semibold text-gray-900">{n.title}.</strong> {n.text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className={h2}>Or buy at the gate</h2>
                        <p>
                            Counters at the East Gate and at the West Gate (near Saheli Burj) sell tickets from one hour before sunrise until 45 minutes before sunset. The South Gate is exit only at present. The gate price is ₹50 more for a foreign visitor than the online price.
                        </p>
                    </div>

                    <p className="text-sm text-gray-500 border-t border-gray-100 pt-6">
                        Sources, all read on {CHECKED}: the official Taj Mahal site of the Department of Tourism, Government of Uttar Pradesh (<a href={SOURCES.fees} rel="noopener" className="underline">fees and online discount</a>, <a href={SOURCES.ticketing} rel="noopener" className="underline">ticketing</a>); the <a href={SOURCES.district} rel="noopener" className="underline">Agra district administration</a>; ASI&rsquo;s <a href={SOURCES.refundPolicy} rel="noopener" className="underline">e-ticketing refund policy</a>; the <a href={SOURCES.ondc} rel="noopener" className="underline">Press Information Bureau</a>; and the booking portal&rsquo;s own screens, terms and price list. We are a tour company, not the ticket office: for a problem with a ticket, write to ASI.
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
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Rather not deal with the form?</h2>
                    <p className="text-white/80 font-light mb-8">Our same-day Agra tour and our sunrise tour include all monument entrance fees, a private car and an English-speaking guide.</p>
                    <Button asChild className="bg-gold-500 hover:bg-white text-gray-900 py-6 px-6 sm:px-10 rounded-2xl text-lg font-bold h-auto max-w-full whitespace-normal text-center">
                        <Link href="/same-day-agra-tour-from-delhi" className="flex items-center gap-3">See the same-day Agra tour <ArrowRight className="w-5 h-5" /></Link>
                    </Button>
                </div>
            </section>
            <TajTourLinks exclude="/same-day-agra-tour-from-delhi" />
        </main>
    );
}
