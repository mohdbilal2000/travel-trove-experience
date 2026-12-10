import type { GuideCity } from "@/data/guidePricing";
import { centralKm, driveTime } from "@/data/delhiAgraRoute";

/**
 * Copy for the three city guide pages: /agra-tour-guide, /delhi-tour-guide, /jaipur-tour-guide.
 *
 * The pages share one component (components/guide/CityGuidePage.tsx). Prices are not typed
 * here: guide prices come from data/guidePricing.ts and tour prices from data/plans, through
 * the plan ids listed in `tourPlanIds`.
 */
export type CityGuide = {
    key: GuideCity["key"];
    /** Route segment, e.g. "agra-tour-guide". */
    slug: string;
    city: string;
    /** One line under the H1. */
    heroSub: string;
    /** The places named in the page's opening sentence. */
    headline: string;
    /** A shorter list for the meta description, which search engines cut at about 155 characters. */
    metaPlaces: string;
    /** What the guide takes you through, one line each. */
    shows: string[];
    /** The city's tours page, and the plans that give its "tours from" price. */
    toursHref: string;
    /** How the lowest-priced of those plans is described, e.g. "a same-day tour". */
    toursFromLabel: string;
    tourPlanIds: number[];
    /** City-specific things to know. Each must be a fact the site already publishes. */
    notes: { text: string; href: string; linkLabel: string }[];
    crossLinks: { href: string; title: string; text: string }[];
};

export const cityGuides: Record<GuideCity["key"], CityGuide> = {
    agra: {
        key: "agra",
        slug: "agra-tour-guide",
        city: "Agra",
        heroSub: "A government-approved licensed guide for the Taj Mahal, Agra Fort and Fatehpur Sikri, in your language.",
        headline: "the Taj Mahal, Agra Fort and Fatehpur Sikri",
        metaPlaces: "the Taj Mahal, Agra Fort and Fatehpur Sikri",
        shows: [
            "Taj Mahal: the story of the monument, and where to stand for your photographs",
            "Agra Fort: the UNESCO-listed Mughal fort and its palaces",
            "Fatehpur Sikri: the abandoned Mughal capital outside Agra",
            "Itimad-ud-Daulah: the marble tomb often called the Baby Taj",
            "Mehtab Bagh: the garden across the Yamuna, facing the Taj Mahal",
            "Akbar's Tomb at Sikandra",
        ],
        toursHref: "/agra-tours",
        toursFromLabel: "a same-day tour",
        tourPlanIds: [2001, 2016, 2000, 2017],
        notes: [
            { text: "The Taj Mahal is closed every Friday. The other Agra monuments stay open.", href: "/taj-mahal-opening-hours", linkLabel: "Opening hours for your date" },
            { text: "Monument tickets are separate from the guide's fee. Children under 15 enter free.", href: "/taj-mahal-tickets", linkLabel: "Taj Mahal ticket prices" },
            { text: "The gates open 30 minutes before sunrise.", href: "/taj-mahal-sunrise-tour", linkLabel: "Taj Mahal sunrise tour" },
        ],
        crossLinks: [
            { href: "/agra-tours", title: "Agra Tours", text: "Taj Mahal day trips and longer stays" },
            { href: "/taj-mahal-opening-hours", title: "Taj Mahal Opening Hours", text: "Times for any date, and the Friday closure" },
            { href: "/about/avneesh-dixit", title: "Meet Avneesh Dixit", text: "Our lead guide" },
        ],
    },
    delhi: {
        key: "delhi",
        slug: "delhi-tour-guide",
        city: "Delhi",
        heroSub: "A government-approved licensed guide for the Red Fort, Qutub Minar, Humayun's Tomb and Old Delhi, in your language.",
        headline: "the Red Fort, Qutub Minar, Humayun's Tomb and Old Delhi",
        metaPlaces: "the Red Fort, Qutub Minar and Old Delhi",
        shows: [
            "Red Fort: the Mughal imperial fortress",
            "Jama Masjid and Chandni Chowk: the heart of Old Delhi",
            "Qutub Minar: the UNESCO-listed tower and its ruins",
            "Humayun's Tomb: the garden tomb built before the Taj Mahal",
            "India Gate and the government quarter of New Delhi",
            "Lotus Temple and Akshardham Temple, if you would like to add them",
        ],
        toursHref: "/delhi-tours",
        toursFromLabel: "a same-day tour",
        tourPlanIds: [1001, 1004],
        notes: [
            { text: `Continuing to Agra? It is about ${centralKm} km from central Delhi by the Yamuna Expressway, ${driveTime} by private car.`, href: "/same-day-agra-tour-from-delhi", linkLabel: "Same-day Agra tour from Delhi" },
            { text: "Seeing Delhi, Agra and Jaipur together puts the guide, the car and the hotels in one written quote.", href: "/golden-triangle-tours", linkLabel: "Golden Triangle tours" },
        ],
        crossLinks: [
            { href: "/agra-tour-guide", title: "Agra Tour Guide", text: "The Taj Mahal and Mughal Agra" },
            { href: "/jaipur-tour-guide", title: "Jaipur Tour Guide", text: "Amber Fort and the Pink City" },
            { href: "/golden-triangle-tours", title: "Golden Triangle Tours", text: "Delhi, Agra and Jaipur" },
        ],
    },
    jaipur: {
        key: "jaipur",
        slug: "jaipur-tour-guide",
        city: "Jaipur",
        heroSub: "A government-approved licensed guide for Amber Fort, the City Palace, Hawa Mahal and the Pink City, in your language.",
        headline: "Amber Fort, the City Palace, Hawa Mahal and Jantar Mantar",
        metaPlaces: "Amber Fort, the City Palace and Hawa Mahal",
        shows: [
            "Amber Fort: the hilltop fort and palace above the old capital",
            "City Palace: royal courtyards and museums",
            "Hawa Mahal: the Palace of Winds",
            "Jantar Mantar: the UNESCO-listed astronomical observatory",
            "Nahargarh Fort and Jal Mahal: the ridge-top view and the lake palace",
            "Albert Hall Museum, if you would like to add it",
        ],
        toursHref: "/jaipur-tours",
        toursFromLabel: "two days with one night in a hotel",
        tourPlanIds: [3002, 3003, 3005],
        notes: [
            { text: "Seeing Delhi, Agra and Jaipur together puts the guide, the car and the hotels in one written quote.", href: "/golden-triangle-tours", linkLabel: "Golden Triangle tours" },
            { text: "Adding more of Rajasthan? See the longer route.", href: "/rajasthan-golden-triangle-tour", linkLabel: "Rajasthan and Golden Triangle tour" },
        ],
        crossLinks: [
            { href: "/agra-tour-guide", title: "Agra Tour Guide", text: "The Taj Mahal and Mughal Agra" },
            { href: "/delhi-tour-guide", title: "Delhi Tour Guide", text: "Old Delhi and New Delhi" },
            { href: "/jaipur-tours", title: "Jaipur Tours", text: "Private tours of the Pink City" },
        ],
    },
};
