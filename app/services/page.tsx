import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Car, FileText, Map as MapIcon, Phone, Star } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import GoogleTrustBlock from "@/components/shared/GoogleTrustBlock";
import RelatedPages from "@/components/shared/RelatedPages";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { servicesProvided, servicesFaqs } from "@/data/servicesProvided";
import { transportOptions } from "@/data/plannerOptions";
import { siteConfig } from "@/lib/siteConfig";

const whatsappQuote = `${siteConfig.whatsappHref}?text=${encodeURIComponent(
    "Hi Guide India Tours! I would like a quote for a private tour."
)}`;

// The practical side of the ten services. Vehicle sizes and languages are read from the same
// data the trip planner and the guide pages use, so this page cannot drift from them.
const details = [
    {
        icon: BadgeCheck,
        title: "Your guide",
        body: "Sightseeing is led by a government-approved licensed tourist guide.",
        rows: [
            { k: "Languages", v: siteConfig.languages.join(", ") },
            { k: "On request", v: siteConfig.languagesOnRequest.join(", ") },
        ],
        link: { href: "/guide-booking", label: "Book a guide by the day" },
    },
    {
        icon: Car,
        title: "Your vehicle",
        body: "A private, air-conditioned vehicle with a professional driver, matched to the size of your group.",
        rows: transportOptions.map((t) => ({ k: t.label, v: t.desc.replace(" · ", ", ") })),
        link: { href: "/plans", label: "See all tour plans" },
    },
    {
        icon: MapIcon,
        title: "Your itinerary and hotels",
        body: "Tours are built around your interests and your pace. Hotels can be arranged as part of the tour, as per availability.",
        rows: [
            { k: "On every plan page", v: "What is included and what is not" },
            { k: "In your quote", v: "The same list, in writing, in your own currency" },
        ],
        link: { href: "/golden-triangle-tours", label: "Golden Triangle tours" },
    },
    {
        icon: FileText,
        title: "Booking and payment",
        body: "Send your dates and we aim to reply with a written quote within 2 hours.",
        rows: [
            { k: "To confirm", v: "25% advance" },
            { k: "Balance", v: "On arrival, on the first day of the tour" },
            { k: "Short notice", v: "Accepted as per availability, confirmed in writing" },
        ],
        link: { href: "/contact", label: "Ask for a quote" },
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-ivory-100">
            {/* Hero */}
            <section className="relative pt-28 md:pt-40 pb-14 md:pb-20 bg-white border-b border-gray-100 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                        <div className="lg:col-span-7">
                            <Breadcrumbs items={[{ label: "Services" }]} className="mb-6" />
                            <p className="text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gold-700 mb-5">
                                {servicesProvided.subtitle}
                            </p>
                            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-gray-900 leading-[1.02] tracking-tight mb-6">
                                Services <span className="text-maroon-600">Provided</span>
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-2xl">
                                {servicesProvided.intro}
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a
                                    href={whatsappQuote}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-maroon-600 hover:bg-maroon-700 text-white font-bold shadow-lg shadow-maroon-600/20 transition-colors"
                                >
                                    <WhatsAppIcon className="w-5 h-5" /> Get a quote on WhatsApp
                                </a>
                                <Link
                                    href="/plans"
                                    className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-2xl border-2 border-gray-300 text-gray-900 font-bold hover:border-maroon-600 hover:text-maroon-600 transition-colors"
                                >
                                    See tour plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative aspect-[4/3] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/agra/getty-images-WQ6WY27_uhQ-unsplash.jpg"
                                    alt="The Taj Mahal seen along its reflecting pool in Agra"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                />
                            </div>
                            <a
                                href={siteConfig.social.googleMaps}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-maroon-600 transition-colors"
                            >
                                <Star className="w-4 h-4 fill-gold-500 text-gold-500" aria-hidden="true" />
                                Rated {siteConfig.rating.value}/5 from {siteConfig.rating.count} reviews on Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* The ten standard services */}
            <section className="py-16 md:py-24" aria-labelledby="services-heading">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex items-center gap-4 mb-4 md:mb-6">
                        <span className="h-px w-10 bg-gold-500" aria-hidden="true" />
                        <h2 id="services-heading" className="text-xs font-black uppercase tracking-[0.25em] text-gray-700">
                            Ten things we take care of
                        </h2>
                    </div>
                    <ol className="md:columns-2 md:gap-x-16">
                        {servicesProvided.items.map((s, i) => (
                            <li key={s.title} className="break-inside-avoid flex gap-5 md:gap-6 py-6 border-b border-gray-200">
                                <span aria-hidden="true" className="font-serif text-3xl md:text-4xl text-gold-700 leading-none w-11 md:w-14 shrink-0 tabular-nums">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div>
                                    <h3 className="text-lg md:text-xl font-bold text-maroon-600 leading-snug">{s.title}</h3>
                                    <p className="mt-1.5 text-gray-600 leading-relaxed">{s.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Closing band of the standard copy */}
            <section className="band-cta py-14 md:py-20 text-center">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
                        {servicesProvided.closing.title}
                    </h2>
                    <p className="mt-5 text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-gold-400 leading-loose">
                        {servicesProvided.closing.subtitle}
                    </p>
                </div>
            </section>

            {/* Practical details */}
            <section className="py-16 md:py-24 bg-white" aria-labelledby="details-heading">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="max-w-2xl mb-10 md:mb-14">
                        <h2 id="details-heading" className="text-3xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                            The practical <span className="text-maroon-600">details</span>
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 font-light leading-relaxed">
                            Who guides you, what you travel in, and how the trip is put together and paid for.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {details.map((d) => (
                            <article key={d.title} className="flex flex-col bg-ivory-100 rounded-3xl border border-gray-200 p-7 md:p-9">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-maroon-600/10 text-maroon-600 flex items-center justify-center shrink-0">
                                        <d.icon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-gray-900">{d.title}</h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed">{d.body}</p>
                                <dl className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
                                    {d.rows.map((r) => (
                                        <div key={r.k} className="flex flex-col sm:flex-row sm:gap-6 py-3">
                                            <dt className="sm:w-40 shrink-0 text-xs font-black uppercase tracking-widest text-gray-500 pt-0.5">{r.k}</dt>
                                            <dd className="text-sm font-medium text-gray-800 leading-relaxed">{r.v}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <Link
                                    href={d.link.href}
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-maroon-600 hover:text-maroon-700 hover:gap-3 transition-all self-start"
                                >
                                    {d.link.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Questions */}
            <section className="py-16 md:py-24" aria-labelledby="services-faq-heading">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 id="services-faq-heading" className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-10">
                        Questions about our <span className="text-maroon-600">services</span>
                    </h2>
                    <div className="space-y-4">
                        {servicesFaqs.map((f) => (
                            <details key={f.question} className="group bg-white rounded-2xl border border-gray-200 overflow-hidden">
                                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 text-base md:text-lg font-bold text-gray-900">
                                    <span>{f.question}</span>
                                    <span aria-hidden="true" className="text-maroon-600 transition-transform group-open:rotate-45 text-2xl leading-none flex-shrink-0">+</span>
                                </summary>
                                <p className="px-6 md:px-8 pb-6 md:pb-8 -mt-1 text-gray-600 leading-relaxed">{f.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <GoogleTrustBlock />

            {/* Contact */}
            <section className="band-cta py-16 md:py-24 text-center text-white">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl sm:text-5xl font-display font-bold leading-tight">Tell us your dates</h2>
                    <p className="mt-4 text-lg text-white/80 font-light">
                        We aim to reply with a written quote within 2 hours, in your own currency.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                            href={whatsappQuote}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-2xl bg-white text-maroon-700 font-bold hover:bg-ivory-300 transition-colors"
                        >
                            <WhatsAppIcon className="w-5 h-5" /> Message us on WhatsApp
                        </a>
                        <a
                            href={siteConfig.telHref}
                            className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-2xl border-2 border-white/60 text-white font-bold hover:bg-white hover:text-maroon-700 transition-colors"
                        >
                            <Phone className="w-5 h-5" aria-hidden="true" /> Call {siteConfig.phoneDisplay}
                        </a>
                    </div>
                    <p className="mt-6 text-sm text-white/80">
                        Open 24 hours ·{" "}
                        <a
                            href={siteConfig.social.googleMaps}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-4 hover:text-white"
                        >
                            Find us on Google Maps
                        </a>
                    </p>
                </div>
            </section>

            <RelatedPages
                title="Explore More"
                pages={[
                    {
                        href: "/plans",
                        title: "All Tour Plans",
                        description: "Private tours across the Golden Triangle and Rajasthan, from one day to several weeks.",
                    },
                    {
                        href: "/guide-booking",
                        title: "Book a Guide",
                        description: "A government-licensed guide by the day in Agra, Delhi or Jaipur.",
                    },
                    {
                        href: "/plan-your-trip",
                        title: "Planning From Abroad",
                        description: "Time difference, guide languages, quotes in your currency and visa pointers by country.",
                    },
                ]}
            />
        </main>
    );
}
