import type { TravelPlan } from "@/data/types/travelPlanTypes";
import { guidePrices } from "@/data/guidePricing";
import { formatUsd, planById, planUsdNumber } from "@/lib/planLookup";

/**
 * The price list on /golden-triangle-tour-cost and the figures /private-vs-group-tour quotes.
 *
 * Every row is one real plan from data/plans, named here only by its id. Titles, durations,
 * prices and inclusions are read from the plan and never typed in this file, so these pages
 * cannot disagree with a plan page. To add or drop a row, edit the id lists in GROUPS.
 *
 * Server-side only: it reads every plan through lib/planLookup.
 */

type GroupSpec = {
    key: "day" | "jaipur" | "goldenTriangle" | "rajasthan";
    heading: string;
    /** Pages that list more plans of this kind than the price list shows. */
    more: { href: string; label: string }[];
    planIds: number[];
};

const GROUPS: GroupSpec[] = [
    {
        key: "day",
        heading: "Day tours",
        more: [
            { href: "/same-day-agra-tour-from-delhi", label: "More same-day Agra tours" },
            { href: "/taj-mahal-sunrise-tour", label: "Taj Mahal sunrise tour" },
            { href: "/delhi-tours", label: "More Delhi tours" },
        ],
        planIds: [1001, 2001, 2016, 2000],
    },
    {
        key: "jaipur",
        heading: "Jaipur",
        more: [{ href: "/jaipur-tours", label: "More Jaipur tours" }],
        planIds: [3002],
    },
    {
        key: "goldenTriangle",
        heading: "Golden Triangle: Delhi, Agra and Jaipur",
        more: [{ href: "/golden-triangle-tours", label: "More Golden Triangle tours" }],
        planIds: [17, 11, 1, 12, 15, 13],
    },
    {
        key: "rajasthan",
        heading: "Golden Triangle with Rajasthan",
        more: [{ href: "/rajasthan-golden-triangle-tour", label: "More Rajasthan routes" }],
        planIds: [4009, 9],
    },
];

/** The same-day Agra plans from Delhi that this page quotes in sentences. */
const AGRA_DAY_PLAN_ID = 2001;
const AGRA_SUNRISE_PLAN_IDS = [2016, 2000];

/** A plan's own inclusion lines that bear on cost: stay, transport, guide, entrance fees, meals. */
const COST_LINE = /hotel|hostel|guesthouse|accommodation|\bnights?\b|vehicle|\bcar\b|\bsuv\b|\bvan\b|minivan|transport|transfer|guide|entrance|breakfast|lunch|dinner|meals/i;
const TRANSPORT_LINE = /vehicle|\bcar\b|\bsuv\b|\bvan\b|minivan|transport/i;
const PRIVATE_VEHICLE_LINE = /private (air-conditioned )?(vehicle|car|minivan)/i;

export type CostRow = {
    id: number;
    title: string;
    duration: string;
    /** The plan's stored dollar price, formatted as its own page shows it. */
    price: string;
    priceNumber: number;
    href: string;
    /** The plan's own cost-relevant inclusion lines, word for word. */
    inclusions: string[];
    /** True when the plan's inclusions list a private vehicle. */
    privateVehicle: boolean;
    /** The plan's own transport line, if it has one. */
    transport: string | null;
};

const toRow = (plan: TravelPlan): CostRow => {
    const priceNumber = planUsdNumber(plan.id);
    return {
        id: plan.id,
        title: plan.title,
        duration: plan.duration,
        price: formatUsd(priceNumber),
        priceNumber,
        href: `/plans/${plan.id}`,
        inclusions: plan.inclusions.filter((line) => COST_LINE.test(line)),
        privateVehicle: plan.inclusions.some((line) => PRIVATE_VEHICLE_LINE.test(line)),
        transport: plan.inclusions.find((line) => TRANSPORT_LINE.test(line)) ?? null,
    };
};

const byPrice = (a: CostRow, b: CostRow) => a.priceNumber - b.priceNumber;
const rowsFor = (ids: number[]) => ids.map((id) => toRow(planById(id))).sort(byPrice);

/** The price list, group by group, each group sorted by price, low to high. */
export const costGroups = GROUPS.map((group) => ({
    key: group.key,
    heading: group.heading,
    more: group.more,
    rows: rowsFor(group.planIds),
}));

/** Every plan row in the price list. */
export const costRows: CostRow[] = costGroups.flatMap((group) => group.rows);

const groupRows = (key: GroupSpec["key"]) => costGroups.find((group) => group.key === key)!.rows;
const lowestPriced = (rows: CostRow[], what: string): CostRow => {
    if (rows.length === 0) throw new Error(`The tour cost page has no ${what} to quote`);
    return [...rows].sort(byPrice)[0];
};

const goldenTriangleRows = groupRows("goldenTriangle");

/** Inclusion lines that every one of these plans lists, word for word. */
const sharedInclusions = (ids: number[]): string[] => {
    const [first, ...rest] = ids.map((id) => planById(id).inclusions);
    return first.filter((line) => rest.every((other) => other.includes(line)));
};

/**
 * The figures the two pages quote in sentences. Each one is a row of the price list, or a
 * number worked out from those rows, so a sentence cannot name a price the list does not show.
 */
export const costFigures = {
    /** The lowest-priced Golden Triangle plan whose inclusions list a private vehicle. */
    privateGoldenTriangle: lowestPriced(goldenTriangleRows.filter((row) => row.privateVehicle), "private Golden Triangle plan"),
    /** Golden Triangle plans in the list that do not list a private vehicle. */
    sharedGoldenTriangle: goldenTriangleRows.filter((row) => !row.privateVehicle),
    /** The lowest-priced day tour in the list. */
    dayTour: lowestPriced(groupRows("day"), "day tour"),
    /** The lowest-priced day tour whose inclusions list a private vehicle. */
    privateDayTour: lowestPriced(groupRows("day").filter((row) => row.privateVehicle), "private day tour"),
    /** The same-day Agra tour from Delhi. */
    agraDay: toRow(planById(AGRA_DAY_PLAN_ID)),
    /** The lowest-priced sunrise version of the same-day Agra tour. */
    agraSunrise: lowestPriced(rowsFor(AGRA_SUNRISE_PLAN_IDS), "sunrise tour"),
    /** What the same-day Agra plans from Delhi all list, word for word. */
    agraDayShared: sharedInclusions([AGRA_DAY_PLAN_ID, ...AGRA_SUNRISE_PLAN_IDS]),
    /** Lowest and highest price in the list, and how many plans it holds. */
    low: lowestPriced(costRows, "plan"),
    high: [...costRows].sort(byPrice)[costRows.length - 1],
    count: costRows.length,
} as const;

/** The guide-only line at the foot of the price list, from data/guidePricing.ts. */
export const guideOnlyRow = {
    title: "Private guide only",
    href: "/guide-booking",
    unit: "per monument",
    price: guidePrices.perMonument,
    detail: `A licensed guide without a car or hotel. Half day from ${guidePrices.halfDay}, full day from ${guidePrices.fullDay}.`,
} as const;
