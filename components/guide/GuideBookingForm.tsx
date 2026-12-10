"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Star,
    CheckCircle,
    Phone,
    Shield,
    Calendar,
    ArrowRight,
    Check,
    Plus,
    Info,
    Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/shared/OptimizedImage";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/siteConfig";
import {
    type GuideDuration,
    guideCities,
    guideFormLanguages,
    guideLevelPrice,
    guideLevels,
} from "@/data/guidePricing";

const todayIso = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const prettyDate = (iso: string) =>
    iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";

function StepHeader({ n, title, hint, done }: { n: number; title: string; hint: string; done: boolean }) {
    return (
        <div className="flex items-start gap-4 mb-5">
            <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors",
                done ? "bg-green-600 text-white" : "bg-maroon-600 text-white"
            )}>
                {done ? <Check className="w-4 h-4" /> : n}
            </div>
            <div>
                <h2 className="text-xl md:text-2xl font-display font-bold text-gray-900 leading-tight">{title}</h2>
                <p className="text-sm text-gray-500 mt-0.5">{hint}</p>
            </div>
        </div>
    );
}

/** The hero and the four-step request form. Nothing is charged here: it opens WhatsApp with the request. */
export default function GuideBookingForm({ included }: { included: { title: string; text: string }[] }) {
    const [cityKey, setCityKey] = useState<string>("agra");
    const [date, setDate] = useState<string>("");
    const [guests, setGuests] = useState<number>(2);
    const [language, setLanguage] = useState<string>("english");
    const [levelId, setLevelId] = useState<number | null>(null);
    const [duration, setDuration] = useState<GuideDuration | null>(null);
    const [monuments, setMonuments] = useState<string[]>([]);

    // A city page links here with ?city=delhi so the form opens on that city.
    useEffect(() => {
        const wanted = new URLSearchParams(window.location.search).get("city");
        if (wanted && guideCities.some((c) => c.key === wanted)) setCityKey(wanted);
    }, []);

    const cityData = guideCities.find((c) => c.key === cityKey) ?? guideCities[0];
    const level = useMemo(() => guideLevels.find((p) => p.id === levelId), [levelId]);
    const needsDuration = Boolean(level?.halfDay && level?.fullDay);
    const isFriday = date ? new Date(`${date}T00:00:00`).getDay() === 5 : false;
    const tajPicked = monuments.includes("Taj Mahal");
    const langEntry = guideFormLanguages.find((l) => l.value === language) ?? guideFormLanguages[0];

    const changeCity = (key: string) => { setCityKey(key); setMonuments([]); };
    const toggle = (m: string) => setMonuments((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));

    const price = level ? guideLevelPrice(level, duration) : "";

    const missing: string[] = [];
    if (!date) missing.push("date");
    if (!level) missing.push("service level");
    if (needsDuration && !duration) missing.push("half or full day");
    if (monuments.length === 0) missing.push("at least one monument");
    const ready = missing.length === 0;

    const send = () => {
        if (!ready || !level) return;
        const msg = [
            "Hi Guide India Tours! I'd like to book a guide.",
            `City: ${cityData.city}`,
            `Date: ${prettyDate(date)}`,
            `Guests: ${guests}`,
            `Language: ${langEntry.label}`,
            `Service: ${level.name}${duration ? ` (${duration === "halfDay" ? "half day" : "full day"})` : ""}`,
            `Monuments: ${monuments.join(", ")}`,
            "Please confirm availability and the final price.",
        ].join("\n");
        window.open(`${siteConfig.whatsappHref}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    const card = "bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-8";
    const chip = (on: boolean) => cn(
        "px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors text-left",
        on ? "border-maroon-600 bg-maroon-600 text-white" : "border-gray-200 bg-white text-gray-700 hover:border-maroon-600/50"
    );

    return (
        <>
            {/* Hero */}
            <section className="relative pt-28 md:pt-36 pb-10 md:pb-14 overflow-hidden">
                <div className="absolute inset-0">
                    <OptimizedImage src={cityData.image} alt={cityData.imageAlt} className="w-full h-full object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
                </div>
                <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                    <Breadcrumbs items={[{ label: "Private Tour Guide" }]} className="mb-5 text-white/80" />
                    <p className="text-gold-500 text-xs font-bold uppercase tracking-[0.25em] mb-3">Agra · Delhi · Jaipur</p>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight max-w-2xl">
                        Private tour guide in India
                    </h1>
                    <p className="text-white/80 mt-4 max-w-xl text-base md:text-lg">
                        Book a licensed guide for the Taj Mahal, Delhi or Jaipur. Pick your date, language and monuments, and we confirm availability and the final price on WhatsApp. No payment on this page.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm text-white/85">
                        <span className="flex items-center gap-2"><Star className="w-4 h-4 text-gold-500 fill-current" /> {siteConfig.rating.value}/5 on Google</span>
                        <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-gold-500" /> Government-approved guides</span>
                        <span className="flex items-center gap-2"><Tag className="w-4 h-4 text-gold-500" /> From {guideLevels[0].price} per monument</span>
                    </div>
                    <a href="#prices" className="inline-block mt-5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                        See all guide prices
                    </a>
                </div>
            </section>

            {/* Included strip */}
            <div className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-6xl py-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-maroon-600">With your guide</span>
                    {included.map((item) => (
                        <span key={item.title} className="flex items-center gap-2 text-sm text-gray-700" title={item.text}>
                            <Check className="w-4 h-4 text-maroon-600 flex-shrink-0" />
                            {item.title}
                        </span>
                    ))}
                </div>
            </div>

            <section id="guide-form" className="py-8 md:py-14 scroll-mt-24" aria-label="Guide request form">
                <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    <div className="lg:col-span-8 space-y-5">

                        {/* 1 City + date + guests */}
                        <div className={card}>
                            <StepHeader n={1} title="Where and when" hint="Choose the city, your date and how many of you are traveling" done={!!date} />
                            <div className="flex flex-wrap gap-2 mb-5">
                                {guideCities.map((c) => (
                                    <button key={c.key} type="button" aria-pressed={cityKey === c.key} onClick={() => changeCity(c.key)} className={chip(cityKey === c.key)}>
                                        {c.city}
                                    </button>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="block">
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Tour date</span>
                                    <div className="relative mt-1.5">
                                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-maroon-600 pointer-events-none" />
                                        <input type="date" value={date} min={todayIso()} onChange={(e) => setDate(e.target.value)}
                                            className="w-full pl-11 pr-3 py-3 bg-white border border-gray-200 rounded-xl focus:border-maroon-600 focus:ring-2 focus:ring-maroon-600/15 outline-none text-base" />
                                    </div>
                                </label>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Guests</span>
                                    <div className="mt-1.5 flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
                                        <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="w-12 h-12 text-xl text-gray-600 hover:bg-gray-50">−</button>
                                        <span className="flex-1 text-center font-semibold tabular-nums">{guests} {guests === 1 ? "guest" : "guests"}</span>
                                        <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))} className="w-12 h-12 text-xl text-gray-600 hover:bg-gray-50">+</button>
                                    </div>
                                </div>
                            </div>
                            {isFriday && cityKey === "agra" && (
                                <div className="mt-4 flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-900" role="status">
                                    <Info className="w-5 h-5 text-amber-600 flex-shrink-0" />
                                    <p><b>The Taj Mahal is closed on Fridays.</b> Agra Fort, Itimad-ud-Daulah, Mehtab Bagh and Fatehpur Sikri stay open{tajPicked ? ". Please remove the Taj Mahal or pick another date" : ""}.</p>
                                </div>
                            )}
                        </div>

                        {/* 2 Language */}
                        <div className={card}>
                            <StepHeader n={2} title="Guide language" hint="Guides in several languages; some are arranged on request" done={true} />
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {guideFormLanguages.map((l) => (
                                    <button key={l.value} type="button" aria-pressed={language === l.value} onClick={() => setLanguage(l.value)} className={chip(language === l.value)}>
                                        {l.label}
                                        {l.onRequest && <span className="block text-[11px] font-normal opacity-80">on request</span>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 3 Service level */}
                        <div className={card}>
                            <StepHeader n={3} title="Service level" hint="Prices are starting rates; we confirm the final price before you book" done={!!level && (!needsDuration || !!duration)} />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {guideLevels.map((p) => {
                                    const on = levelId === p.id;
                                    return (
                                        <button key={p.id} type="button" aria-pressed={on}
                                            onClick={() => { setLevelId(on ? null : p.id); setDuration(null); }}
                                            className={cn("relative text-left rounded-xl border p-5 transition-colors",
                                                on ? "border-maroon-600 ring-2 ring-maroon-600/20 bg-maroon-600/[0.03]" : "border-gray-200 bg-white hover:border-maroon-600/50")}>
                                            {p.popular && <span className="absolute -top-2.5 left-5 bg-maroon-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">Most popular</span>}
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <div className="font-bold text-gray-900 text-lg">{p.name}</div>
                                                    <div className="text-xs text-gray-500">{p.subtitle}</div>
                                                </div>
                                                <div className="text-right flex-shrink-0">
                                                    <div className="text-[10px] uppercase tracking-wider text-gray-500">From</div>
                                                    <div className="text-lg font-bold text-maroon-600 whitespace-nowrap">{p.halfDay ?? p.price}</div>
                                                </div>
                                            </div>
                                            <ul className="mt-3 space-y-1.5">
                                                {p.features.slice(0, 4).map((f) => (
                                                    <li key={f} className="flex gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />{f}</li>
                                                ))}
                                            </ul>
                                        </button>
                                    );
                                })}
                            </div>
                            {needsDuration && (
                                <div className="mt-4 flex gap-2 p-1 bg-gray-100 rounded-xl max-w-sm">
                                    {(["halfDay", "fullDay"] as const).map((d) => (
                                        <button key={d} type="button" aria-pressed={duration === d} onClick={() => setDuration(d)}
                                            className={cn("flex-1 py-2.5 rounded-lg text-sm font-semibold", duration === d ? "bg-white text-maroon-600 shadow" : "text-gray-500")}>
                                            {d === "halfDay" ? "Half day" : "Full day"}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* 4 Monuments */}
                        <div className={card}>
                            <StepHeader n={4} title={`Monuments in ${cityData.city}`} hint="Tap everything you would like to see" done={monuments.length > 0} />
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                {cityData.monuments.map((m) => {
                                    const on = monuments.includes(m);
                                    return (
                                        <button key={m} type="button" aria-pressed={on} onClick={() => toggle(m)} className={cn(chip(on), "flex items-center justify-between gap-2")}>
                                            <span>{m}</span>
                                            {on ? <CheckCircle className="w-4 h-4 flex-shrink-0" /> : <Plus className="w-4 h-4 text-gray-500 flex-shrink-0" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <aside className="lg:col-span-4" aria-label="Your request">
                        <div className="lg:sticky lg:top-28 space-y-4">
                            <div className={card}>
                                <h3 className="text-lg font-display font-bold text-gray-900 mb-4">Your request</h3>
                                <dl className="space-y-3 text-sm">
                                    {[
                                        ["City", cityData.city],
                                        ["Date", date ? prettyDate(date) : "—"],
                                        ["Guests", String(guests)],
                                        ["Language", langEntry.label],
                                        ["Service", level ? `${level.name}${duration ? ` · ${duration === "halfDay" ? "half day" : "full day"}` : ""}` : "—"],
                                        ["Monuments", monuments.length ? monuments.join(", ") : "—"],
                                    ].map(([k, v]) => (
                                        <div key={k} className="flex justify-between gap-4 border-b border-gray-100 pb-2.5">
                                            <dt className="text-gray-500">{k}</dt>
                                            <dd className="font-semibold text-gray-900 text-right">{v}</dd>
                                        </div>
                                    ))}
                                </dl>
                                {level && (
                                    <div className="mt-4 flex items-baseline justify-between">
                                        <span className="text-sm text-gray-500">Starting price</span>
                                        <span className="text-2xl font-bold text-maroon-600">{price}</span>
                                    </div>
                                )}
                                <Button onClick={send} disabled={!ready} className="w-full mt-5 h-12 rounded-xl bg-maroon-600 hover:bg-maroon-700 text-white font-semibold text-base">
                                    Send request on WhatsApp <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                                {!ready && <p className="mt-2 text-xs text-gray-500 text-center">Still needed: {missing.join(", ")}</p>}
                                <p className="mt-3 text-xs text-gray-500 text-center leading-relaxed">No payment now. We confirm availability and the final price on WhatsApp, and your booking is confirmed only after you approve.</p>
                            </div>
                            <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-5 hover:border-green-500/50">
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">Questions first?</p>
                                    <p className="text-xs text-gray-500">Chat with us on WhatsApp</p>
                                </div>
                                <Phone className="w-5 h-5 text-green-600" />
                            </a>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
