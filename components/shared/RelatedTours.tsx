import Link from "next/link";

/**
 * Descriptive internal links to the buying and planning pages that otherwise
 * sit only in the footer. Shown on the home page and the four city hubs.
 * Every line below restates what the target page itself says; add no claims here.
 */
const links = [
    { href: "/same-day-agra-tour-from-delhi", label: "Same-day Agra tour from Delhi", note: "Private car, guide and monument fees, Delhi to the Taj Mahal and back in one day." },
    { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour", note: "Be at the gates as they open, from Delhi or from your Agra hotel." },
    { href: "/rajasthan-golden-triangle-tour", label: "10-day Rajasthan Golden Triangle tour", note: "Delhi, Agra, Jaipur, Jodhpur and Udaipur with heritage hotel stays." },
    { href: "/last-minute-golden-triangle-tour", label: "Last-minute Golden Triangle tour", note: "Guide and vehicle bookings one or two days ahead, subject to availability." },
    { href: "/golden-triangle-photography-tour", label: "Golden Triangle photography tour", note: "Six days across Delhi, Agra and Jaipur with a photography guide." },
    { href: "/private-guided-tours-india", label: "Private guided tours of India", note: "Delhi, Agra, Jaipur and Rajasthan with a government-approved guide." },
    { href: "/golden-triangle-tour-from-bangalore", label: "Golden Triangle tour from Bangalore", note: "One to five days, Agra first; you book flights, we provide car, driver and guide." },
    { href: "/golden-triangle-tour-cost", label: "Golden Triangle tour cost", note: "What a private tour costs and what the price includes." },
    { href: "/taj-mahal-tickets", label: "Taj Mahal ticket prices", note: "Entry fees, where to buy and which gate is fastest." },
    { href: "/taj-mahal-best-time-to-visit", label: "Best time to visit the Taj Mahal", note: "Month-by-month weather, fog and crowds." },
    { href: "/taj-mahal-guide", label: "Complete Taj Mahal guide", note: "Tickets, hours, dress code, photography rules and sunrise tips." },
];

export default function RelatedTours() {
    return (
        <section className="py-14 md:py-20 bg-ivory-100" aria-labelledby="related-tours-heading">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 id="related-tours-heading" className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8 text-center">
                    More Ways to Plan Your India Trip
                </h2>
                <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                    {links.map((l) => (
                        <li key={l.href} className="border-b border-gray-200 pb-4">
                            <Link href={l.href} className="text-maroon-600 font-bold underline underline-offset-2 hover:text-maroon-700">
                                {l.label}
                            </Link>
                            <p className="text-gray-600 font-light mt-1">{l.note}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
