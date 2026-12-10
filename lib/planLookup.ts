import { allPlans } from "@/data/travelPlans";
import type { TravelPlan } from "@/data/types/travelPlanTypes";
import { numericPrice } from "@/lib/planPrice";

/**
 * Plan prices for sentences, tables and structured data on pages that are not plan pages.
 *
 * A page that says "a same-day Agra tour starts from $149" must read that figure from
 * data/plans, not type it. These helpers throw while the site is building if the plan or
 * its price has gone, so a page can never ship a figure the plan data does not hold.
 *
 * Server-side only: importing this pulls in every plan. Client components should take the
 * finished string as a prop.
 */

/** The plan with this id. Throws when it does not exist. */
export const planById = (id: number): TravelPlan => {
    const plan = allPlans.find((p) => p.id === id);
    if (!plan) throw new Error(`Plan ${id} is not in data/plans`);
    return plan;
};

/** The plan's stored price as a number of US dollars. Throws for a quote-only plan. */
export const planUsdNumber = (id: number): number => {
    const n = numericPrice(planById(id).price);
    if (n === null) throw new Error(`Plan ${id} has no dollar price in data/plans`);
    return n;
};

/** "$1,099" from 1099. */
export const formatUsd = (n: number): string => `$${n.toLocaleString("en-US")}`;

/** The plan's stored price as written on its own page, e.g. "$149". */
export const planUsd = (id: number): string => formatUsd(planUsdNumber(id));

/** The plan's length in days, from its stored duration ("4 Days / 3 Nights" gives 4). Throws when it states none. */
export const planDays = (id: number): number => {
    const m = /(\d+)\s*Days?\b/i.exec(planById(id).duration);
    if (!m) throw new Error(`Plan ${id} has no day count in its duration`);
    return Number(m[1]);
};

/** The lowest stored price among these plans, skipping quote-only ones. Throws when none is priced. */
export const lowestPlanUsdNumber = (ids: number[]): number => {
    const prices = ids.map((id) => numericPrice(planById(id).price)).filter((n): n is number => n !== null);
    if (prices.length === 0) throw new Error(`None of the plans ${ids.join(", ")} has a dollar price`);
    return Math.min(...prices);
};

/** As lowestPlanUsdNumber, formatted: "$89". */
export const lowestPlanUsd = (ids: number[]): string => formatUsd(lowestPlanUsdNumber(ids));
