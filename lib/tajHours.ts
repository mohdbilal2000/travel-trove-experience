/**
 * Taj Mahal visiting hours, worked out for any date.
 *
 * The official visitor site (tajmahal.gov.in, Department of Tourism, Government of
 * Uttar Pradesh) states the rule rather than fixed clock times:
 *   - "Taj Mahal opens 30 Minutes before sunrise and closes 30 Minutes before sunset"
 *   - "Taj Mahal is closed on Fridays for general viewing. Other days it is always open."
 *   - Gate ticket counters: "One Hour before Sunrise upto 45 Minutes before Sunset"
 *
 * Sunrise and sunset are computed here with the NOAA solar position equations for the
 * monument's coordinates. The result agrees with US Naval Observatory tables for Agra
 * to within about a minute (checked in scripts/check-taj-hours.mjs), which is why every
 * time shown to visitors is labelled approximate.
 */

export const TAJ_LAT = 27.1751;
export const TAJ_LON = 78.0421;
/** India Standard Time, UTC+5:30, no daylight saving. */
export const IST_OFFSET_MIN = 330;

export const OFFICIAL_HOURS_SOURCE = 'https://www.tajmahal.gov.in/visiting-hours.aspx';
export const OFFICIAL_TICKETING_SOURCE = 'https://www.tajmahal.gov.in/ticketing.aspx';
export const OFFICIAL_RULES_SOURCE = 'https://www.tajmahal.gov.in/dos-and-donts.aspx';
export const OFFICIAL_NIGHT_SOURCE = 'https://www.tajmahal.gov.in/night-view.aspx';
/** Date the official pages above were last read for this site. */
export const OFFICIAL_SOURCES_CHECKED = '2026-12-10';

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export type Ymd = { y: number; m: number; d: number };

export type TajDay = Ymd & {
    /** YYYY-MM-DD */
    iso: string;
    weekday: (typeof WEEKDAYS)[number];
    isFriday: boolean;
    /** Minutes after midnight, India time. */
    sunriseMin: number;
    sunsetMin: number;
    sunrise: string;
    sunset: string;
    /**
     * Gates: 30 minutes before sunrise to 30 minutes before sunset, rounded to the
     * nearest five minutes because the rule, not a fixed clock time, is what is official.
     */
    opensMin: number;
    closesMin: number;
    opens: string;
    closes: string;
    /** Gate ticket counters: one hour before sunrise to 45 minutes before sunset. */
    ticketFromMin: number;
    ticketUntilMin: number;
    ticketFrom: string;
    ticketUntil: string;
};

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function julianDay(y: number, m: number, d: number): number {
    let yy = y;
    let mm = m;
    if (mm <= 2) {
        yy -= 1;
        mm += 12;
    }
    const a = Math.floor(yy / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + b - 1524.5;
}

/** Sunrise and sunset at the Taj Mahal in minutes after midnight, India time. */
export function sunTimes({ y, m, d }: Ymd): { sunriseMin: number; sunsetMin: number } {
    // Evaluate the sun's position at local noon on the given date.
    const jd = julianDay(y, m, d) + (12 - IST_OFFSET_MIN / 60) / 24;
    const t = (jd - 2451545) / 36525;

    const l0 = (((280.46646 + t * (36000.76983 + t * 0.0003032)) % 360) + 360) % 360;
    const mAnom = 357.52911 + t * (35999.05029 - 0.0001537 * t);
    const ecc = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
    const centre =
        Math.sin(rad(mAnom)) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
        Math.sin(rad(2 * mAnom)) * (0.019993 - 0.000101 * t) +
        Math.sin(rad(3 * mAnom)) * 0.000289;
    const omega = 125.04 - 1934.136 * t;
    const lambda = l0 + centre - 0.00569 - 0.00478 * Math.sin(rad(omega));
    const eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
    const eps = eps0 + 0.00256 * Math.cos(rad(omega));
    const decl = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(lambda))));

    const yv = Math.tan(rad(eps / 2)) ** 2;
    const eqTime =
        4 *
        deg(
            yv * Math.sin(2 * rad(l0)) -
                2 * ecc * Math.sin(rad(mAnom)) +
                4 * ecc * yv * Math.sin(rad(mAnom)) * Math.cos(2 * rad(l0)) -
                0.5 * yv * yv * Math.sin(4 * rad(l0)) -
                1.25 * ecc * ecc * Math.sin(2 * rad(mAnom)),
        );

    // 90.833 degrees: the sun's upper edge on the horizon, with standard refraction.
    const hourAngle = deg(
        Math.acos(
            Math.cos(rad(90.833)) / (Math.cos(rad(TAJ_LAT)) * Math.cos(rad(decl))) -
                Math.tan(rad(TAJ_LAT)) * Math.tan(rad(decl)),
        ),
    );
    const solarNoon = 720 - 4 * TAJ_LON - eqTime + IST_OFFSET_MIN;
    return { sunriseMin: solarNoon - 4 * hourAngle, sunsetMin: solarNoon + 4 * hourAngle };
}

/** 24-hour clock, e.g. 06:27. */
export function hhmm(minutes: number): string {
    const total = Math.round(minutes);
    const h = Math.floor(total / 60);
    const mm = total % 60;
    return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/** 12-hour clock for readers who use it, e.g. 6:27 AM. */
export function clock12(minutes: number): string {
    const total = Math.round(minutes);
    const h24 = Math.floor(total / 60);
    const mm = total % 60;
    const h = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h}:${String(mm).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
}

export function isoOf({ y, m, d }: Ymd): string {
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function parseIso(iso: string): Ymd | null {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!match) return null;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const check = new Date(Date.UTC(y, m - 1, d));
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
    return { y, m, d };
}

export function weekdayIndex({ y, m, d }: Ymd): number {
    return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDays({ y, m, d }: Ymd, n: number): Ymd {
    const date = new Date(Date.UTC(y, m - 1, d + n));
    return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

/** The calendar date in Agra at the given instant. */
export function agraToday(now: Date = new Date()): Ymd {
    const shifted = new Date(now.getTime() + IST_OFFSET_MIN * 60_000);
    return { y: shifted.getUTCFullYear(), m: shifted.getUTCMonth() + 1, d: shifted.getUTCDate() };
}

/** Minutes after midnight in Agra at the given instant. */
export function agraMinutesNow(now: Date = new Date()): number {
    const shifted = new Date(now.getTime() + IST_OFFSET_MIN * 60_000);
    return shifted.getUTCHours() * 60 + shifted.getUTCMinutes();
}

const round5 = (minutes: number) => Math.round(minutes / 5) * 5;

export function tajDay(date: Ymd): TajDay {
    const { sunriseMin, sunsetMin } = sunTimes(date);
    const wd = weekdayIndex(date);
    const opensMin = round5(sunriseMin - 30);
    const closesMin = round5(sunsetMin - 30);
    const ticketFromMin = round5(sunriseMin - 60);
    const ticketUntilMin = round5(sunsetMin - 45);
    return {
        ...date,
        iso: isoOf(date),
        weekday: WEEKDAYS[wd],
        isFriday: wd === 5,
        sunriseMin,
        sunsetMin,
        sunrise: hhmm(sunriseMin),
        sunset: hhmm(sunsetMin),
        opensMin,
        closesMin,
        opens: hhmm(opensMin),
        closes: hhmm(closesMin),
        ticketFromMin,
        ticketUntilMin,
        ticketFrom: hhmm(ticketFromMin),
        ticketUntil: hhmm(ticketUntilMin),
    };
}

export function tajDays(start: Ymd, count: number): TajDay[] {
    return Array.from({ length: count }, (_, i) => tajDay(addDays(start, i)));
}

/** "Thursday 10 December 2026" */
export function longDate(day: Ymd & { weekday?: string }): string {
    const weekday = day.weekday ?? WEEKDAYS[weekdayIndex(day)];
    return `${weekday} ${day.d} ${MONTHS[day.m - 1]} ${day.y}`;
}

/** "Thu 10 Dec" */
export function shortDate(day: Ymd): string {
    return `${WEEKDAYS[weekdayIndex(day)].slice(0, 3)} ${day.d} ${MONTHS[day.m - 1].slice(0, 3)}`;
}

export type MonthSummary = {
    month: (typeof MONTHS)[number];
    year: number;
    /** Earliest and latest gate opening and closing in the month, minutes after midnight. */
    opensEarliestMin: number;
    opensLatestMin: number;
    closesEarliestMin: number;
    closesLatestMin: number;
    /** Sunrise and sunset on the 15th, minutes after midnight. */
    midSunriseMin: number;
    midSunsetMin: number;
    fridays: number[];
};

/** One row per month for the twelve months starting at the given month. */
export function monthSummaries(start: Ymd): MonthSummary[] {
    const out: MonthSummary[] = [];
    for (let i = 0; i < 12; i += 1) {
        const first = new Date(Date.UTC(start.y, start.m - 1 + i, 1));
        const y = first.getUTCFullYear();
        const m = first.getUTCMonth() + 1;
        const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
        const days = Array.from({ length: daysInMonth }, (_, k) => tajDay({ y, m, d: k + 1 }));
        const opens = days.map((day) => day.opensMin);
        const closes = days.map((day) => day.closesMin);
        const mid = days[14];
        out.push({
            month: MONTHS[m - 1],
            year: y,
            opensEarliestMin: Math.min(...opens),
            opensLatestMin: Math.max(...opens),
            closesEarliestMin: Math.min(...closes),
            closesLatestMin: Math.max(...closes),
            midSunriseMin: mid.sunriseMin,
            midSunsetMin: mid.sunsetMin,
            fridays: days.filter((day) => day.isFriday).map((day) => day.d),
        });
    }
    return out;
}

/** Fixed-date Indian public holidays people ask about, with the next occurrence of each. */
export const FIXED_HOLIDAYS = [
    { name: 'New Year’s Day', m: 1, d: 1 },
    { name: 'Republic Day', m: 1, d: 26 },
    { name: 'Independence Day', m: 8, d: 15 },
    { name: 'Gandhi Jayanti', m: 10, d: 2 },
    { name: 'Christmas Day', m: 12, d: 25 },
] as const;

export function upcomingHolidays(from: Ymd, years = 2): Array<TajDay & { name: string }> {
    const out: Array<TajDay & { name: string }> = [];
    const fromIso = isoOf(from);
    for (let y = from.y; y <= from.y + years; y += 1) {
        for (const h of FIXED_HOLIDAYS) {
            const day = tajDay({ y, m: h.m, d: h.d });
            if (day.iso >= fromIso) out.push({ ...day, name: h.name });
        }
    }
    return out.sort((a, b) => a.iso.localeCompare(b.iso)).slice(0, FIXED_HOLIDAYS.length * years);
}
