import type { TravelPlan } from "@/data/types/travelPlanTypes";
import { siteConfig } from "@/lib/siteConfig";

/** A search result shows about this many characters of a page title before cutting it with "...". */
export const TITLE_MAX = 60;

const BRAND_SUFFIX = ` | ${siteConfig.name}`;

/** `text | Guide India Tours` when the whole title fits a search result, otherwise the text alone. */
export const withBrand = (text: string): string =>
    text.length + BRAND_SUFFIX.length <= TITLE_MAX ? text + BRAND_SUFFIX : text;

/** Drops a trailing "| Guide India Tours" from a title that would otherwise be cut off. */
export const fitTitle = (title: string): string =>
    title.length > TITLE_MAX && title.endsWith(BRAND_SUFFIX) ? title.slice(0, -BRAND_SUFFIX.length) : title;

/** "6 Days" from "6 Days / 5 Nights" or "5 Nights / 6 Days". Nothing for same-day and flexible plans. */
const lengthLabel = (plan: TravelPlan): string | null => {
    if (/flexible|same day/i.test(plan.duration)) return null;
    const m = /(\d+)\s*Days?\b/i.exec(plan.duration);
    if (!m) return null;
    const label = `${m[1]} ${m[1] === "1" ? "Day" : "Days"}`;
    // "Jaipur Ultimate Royal Experience - 6 Days" and "Same Day Agra Tour by Train" already say it.
    return plan.title.includes(label) || /same day/i.test(plan.title) ? null : label;
};

/**
 * Page title for a tour plan: its name, then as much of "Private, 6 Days, From $749" as fits.
 * "Private" is used only when the plan's own inclusions say so; the price is the plan's stored price.
 */
export const planTitle = (plan: TravelPlan): string => {
    const isPrivate = plan.inclusions.some((i) => /\bprivate\b/i.test(i)) ? "Private" : null;
    const length = lengthLabel(plan);
    const usd = /\$\s?[\d,]+(?:\.\d+)?/.exec(plan.price)?.[0];
    const price = usd ? `From ${usd}` : null;

    const tails = [[isPrivate, length, price], [length, price], [isPrivate, length], [length], [price]]
        .map((bits) => bits.filter(Boolean).join(", "))
        .filter(Boolean);
    for (const tail of tails) {
        const title = `${plan.title}: ${tail}`;
        if (title.length <= TITLE_MAX) return withBrand(title);
    }
    return withBrand(plan.title);
};
