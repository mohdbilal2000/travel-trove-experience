'use client';

import { useEffect, useId, useState } from 'react';
import {
    type TajDay,
    addDays,
    agraMinutesNow,
    agraToday,
    clock12,
    isoOf,
    longDate,
    parseIso,
    shortDate,
    tajDay,
    tajDays,
} from '@/lib/tajHours';

/**
 * The server sends the rows it rendered so the table is in the HTML for readers and
 * crawlers without JavaScript. Once mounted, the browser recomputes from the real
 * date in Agra, so a cached copy of the page can never show yesterday as today.
 */
function useAgraClock() {
    const [clock, setClock] = useState<{ todayIso: string; minutes: number } | null>(null);
    useEffect(() => {
        const read = () => setClock({ todayIso: isoOf(agraToday()), minutes: agraMinutesNow() });
        read();
        const timer = window.setInterval(read, 60_000);
        return () => window.clearInterval(timer);
    }, []);
    return clock;
}

function statusLine(today: TajDay, tomorrow: TajDay, minutes: number): { tone: 'open' | 'closed' | 'later'; text: string } {
    const next = tomorrow.isFriday ? tajDay(addDays(tomorrow, 1)) : tomorrow;
    const nextLabel = tomorrow.isFriday
        ? `Tomorrow is Friday, so the next opening is ${next.weekday} at about ${clock12(next.opensMin)}.`
        : `It opens again tomorrow, ${next.weekday}, at about ${clock12(next.opensMin)}.`;

    if (today.isFriday) {
        return { tone: 'closed', text: `Today is Friday in Agra, so the Taj Mahal is closed all day. It opens again tomorrow, ${tomorrow.weekday}, at about ${clock12(tomorrow.opensMin)}.` };
    }
    if (minutes < today.opensMin) {
        return { tone: 'later', text: `The Taj Mahal opens today at about ${clock12(today.opensMin)} and closes at about ${clock12(today.closesMin)}.` };
    }
    if (minutes < today.closesMin) {
        return { tone: 'open', text: `The Taj Mahal is open now. Gate ticket counters close at about ${clock12(today.ticketUntilMin)} and the monument closes at about ${clock12(today.closesMin)}.` };
    }
    return { tone: 'closed', text: `The Taj Mahal has closed for today. ${nextLabel}` };
}

const statusHeading = 'text-[11px] font-black uppercase tracking-[0.3em] text-maroon-600 mb-4';
const statusText = 'text-lg md:text-xl text-gray-900 font-medium leading-snug';
/** Tall enough for the longest live sentence, so nothing below moves when the live copy arrives. */
const statusBox = 'min-h-[12.5rem] sm:min-h-[8rem]';

/**
 * In the HTML the card carries its date, so a cached copy read later (or by a crawler
 * that runs no JavaScript) still makes a true statement. In the browser it becomes
 * "Today in Agra" with the live status, worked out from the real clock in India.
 */
export function TajTodayStatus({ serverDay }: { serverDay: TajDay }) {
    const clock = useAgraClock();
    if (!clock) {
        const reopens = tajDay(addDays(serverDay, 1));
        return (
            <div className={statusBox} data-taj-status="dated">
                <h2 id="today-heading" className={statusHeading}>
                    <time dateTime={serverDay.iso}>{longDate(serverDay)}</time>
                </h2>
                <p className={statusText}>
                    {serverDay.isFriday
                        ? `The Taj Mahal is closed on ${longDate(serverDay)}, as it is every Friday. It opens again on ${reopens.weekday} at about ${clock12(reopens.opensMin)}.`
                        : `On ${longDate(serverDay)} the Taj Mahal opens at about ${clock12(serverDay.opensMin)} and closes at about ${clock12(serverDay.closesMin)}, India time.`}
                </p>
            </div>
        );
    }
    const todayYmd = parseIso(clock.todayIso)!;
    const today = tajDay(todayYmd);
    const tomorrow = tajDay(addDays(todayYmd, 1));
    const status = statusLine(today, tomorrow, clock.minutes);
    const dot = status.tone === 'open' ? 'bg-emerald-600' : status.tone === 'later' ? 'bg-gold-500' : 'bg-maroon-600';
    return (
        <div className={statusBox} data-taj-status="live">
            <h2 id="today-heading" className={statusHeading}>Today in Agra</h2>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">
                <time dateTime={today.iso}>{longDate(today)}</time> · {clock12(clock.minutes)} in Agra
            </p>
            <p className={`flex items-start gap-3 ${statusText}`}>
                <span className={`mt-2 inline-block h-2.5 w-2.5 flex-shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                <span>{status.text}</span>
            </p>
        </div>
    );
}

export function TajNextDays({ days }: { days: TajDay[] }) {
    const clock = useAgraClock();
    const start = clock ? parseIso(clock.todayIso) : null;
    const rows = start ? tajDays(start, days.length) : days;
    const todayIso = clock?.todayIso ?? null;
    const tomorrowIso = start ? isoOf(addDays(start, 1)) : null;

    return (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label="Taj Mahal opening and closing times for the next two weeks">
            <table className="w-full text-left text-base">
                <thead>
                    <tr className="border-b border-gray-100 text-[11px] font-black uppercase tracking-widest text-gray-500">
                        <th scope="col" className="py-3 pl-5 pr-3">Date</th>
                        <th scope="col" className="py-3 pr-3">Gates open</th>
                        <th scope="col" className="py-3 pr-3">Gates close</th>
                        <th scope="col" className="py-3 pr-5 hidden sm:table-cell">Sunrise · sunset</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((day) => {
                        const tag = day.iso === todayIso ? 'Today' : day.iso === tomorrowIso ? 'Tomorrow' : null;
                        return (
                            <tr key={day.iso} className={`border-b border-gray-50 last:border-0 ${day.iso === todayIso ? 'bg-ivory-100' : ''}`}>
                                <th scope="row" className="py-3 pl-5 pr-3 font-semibold text-gray-900 whitespace-nowrap">
                                    <time dateTime={day.iso}>{shortDate(day)}</time>
                                    {tag && (
                                        <span className="ml-2 rounded-full bg-maroon-600/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-maroon-600 align-middle">
                                            {tag}
                                        </span>
                                    )}
                                </th>
                                {day.isFriday ? (
                                    <td colSpan={2} className="py-3 pr-3 font-semibold text-maroon-600">Closed (Friday)</td>
                                ) : (
                                    <>
                                        <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">{clock12(day.opensMin)}</td>
                                        <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">{clock12(day.closesMin)}</td>
                                    </>
                                )}
                                <td className="py-3 pr-5 text-gray-500 whitespace-nowrap hidden sm:table-cell">
                                    {clock12(day.sunriseMin)} · {clock12(day.sunsetMin)}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export function TajDateChecker() {
    const inputId = useId();
    const [value, setValue] = useState('');
    const [minIso, setMinIso] = useState<string | undefined>(undefined);
    useEffect(() => {
        const today = isoOf(agraToday());
        setMinIso(today);
        setValue((current) => current || today);
    }, []);

    const parsed = value ? parseIso(value) : null;
    const day = parsed ? tajDay(parsed) : null;

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
            <label htmlFor={inputId} className="block text-sm font-bold text-gray-900 mb-2">
                Choose the date of your visit
            </label>
            <input
                id={inputId}
                type="date"
                value={value}
                min={minIso}
                onChange={(event) => setValue(event.target.value)}
                className="w-full sm:w-auto rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-600"
            />
            <div className="mt-5 text-gray-700 leading-relaxed" aria-live="polite">
                {!day && <p>Pick a date to see whether the Taj Mahal is open and at what time.</p>}
                {day && day.isFriday && (
                    <p>
                        <strong className="text-maroon-600">{longDate(day)} is a Friday: the Taj Mahal is closed.</strong>{' '}
                        Plan the Taj for {tajDay(addDays(day, -1)).weekday} or {tajDay(addDays(day, 1)).weekday} instead. Agra Fort and the other monuments in the city stay open.
                    </p>
                )}
                {day && !day.isFriday && (
                    <>
                        <p>
                            <strong className="text-gray-900">{longDate(day)}: open.</strong>{' '}
                            Gates open at about <strong className="text-gray-900">{clock12(day.opensMin)}</strong> and close at about{' '}
                            <strong className="text-gray-900">{clock12(day.closesMin)}</strong>.
                        </p>
                        <p className="mt-2 text-sm text-gray-600">
                            Sunrise {clock12(day.sunriseMin)}, sunset {clock12(day.sunsetMin)}. Gate ticket counters about {clock12(day.ticketFromMin)} to {clock12(day.ticketUntilMin)}.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
