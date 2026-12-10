/**
 * Guide booking: service levels, prices, cities and languages.
 *
 * This is the one place guide prices are typed. The booking form, the price table,
 * the FAQ answers, the JSON-LD on /guide-booking and the content guard
 * (marketing/scripts/guard.mjs) all read from here, so they cannot disagree.
 *
 * Prices are the owner's commercial figures. Do not change them without the owner.
 */

export type GuideLevel = {
    id: number;
    name: string;
    /** Display price. A range when the level is sold by the half day or the full day. */
    price: string;
    halfDay?: string;
    fullDay?: string;
    subtitle: string;
    /** One plain line for the price table: what the level is. */
    summary: string;
    description: string;
    popular: boolean;
    features: string[];
};

export const guideLevels: GuideLevel[] = [
    {
        id: 1,
        name: "Basic",
        price: "$11.99",
        subtitle: "Licensed Guide – Per Monument",
        summary: "A licensed guide at one monument",
        description: "Ideal for groups of 1–10 looking for expert historical context at a specific site.",
        popular: false,
        features: [
            "Govt-authorized licensed guide",
            "Clear English explanations",
            "Photo assistance",
            "Key history & hidden stories",
            "Entry guidance & directions",
        ],
    },
    {
        id: 2,
        name: "Standard",
        price: "$28.99 – $38.99",
        halfDay: "$28.99",
        fullDay: "$38.99",
        subtitle: "Half Day / Full Day Tour",
        summary: "One guide for a half day or a full day in one city",
        description: "Our most popular choice for a comprehensive city experience.",
        popular: true,
        features: [
            "Licensed government guide",
            "Skip-the-line assistance",
            "Cultural storytelling",
            "Photo help & local tips",
            "Flexible itinerary",
        ],
    },
    {
        id: 3,
        name: "Luxury",
        price: "$55.99 – $111.99",
        halfDay: "$55.99",
        fullDay: "$111.99",
        subtitle: "VIP Expert Guide Experience",
        summary: "A senior expert guide for a half day or a full day",
        description: "A premium, private experience with our most senior academic guides.",
        popular: false,
        features: [
            "Senior expert govt guide",
            "Deep academic storytelling",
            "Personalized private experience",
            "Priority handling",
            "Restaurant suggestions & photo assistance",
        ],
    },
    {
        id: 16,
        name: "Golden Triangle",
        price: "$299",
        subtitle: "Multi-City Tour - Delhi, Agra, Jaipur",
        summary: "A multi-city trip through Delhi, Agra and Jaipur",
        description: "The complete Indian experience across three iconic cities.",
        popular: false,
        features: [
            "Dedicated multi-city guide",
            "All monument entry tickets",
            "Premium private transportation",
            "Luxury hotel accommodations",
            "Local cultural immersions",
        ],
    },
];

export type GuideDuration = "halfDay" | "fullDay";

/** The price shown for a level, narrowed to the half-day or full-day figure once one is chosen. */
export function guideLevelPrice(level: GuideLevel, duration: GuideDuration | null): string {
    if (duration === "halfDay" && level.halfDay) return level.halfDay;
    if (duration === "fullDay" && level.fullDay) return level.fullDay;
    return level.price;
}

/** "11.99" from "$11.99": the bare number for structured data. */
export const priceNumber = (price: string) => price.replace(/[^0-9.]/g, "");

const levelById = (id: number) => guideLevels.find((l) => l.id === id)!;

/** The figures pages quote in sentences, so no page types a guide price by hand. */
export const guidePrices = {
    /** One monument with a licensed guide. */
    perMonument: levelById(1).price,
    /** One guide for half a day. */
    halfDay: levelById(2).halfDay!,
    /** One guide for a full day. */
    fullDay: levelById(2).fullDay!,
    /** Senior expert guide, half day and full day. */
    seniorHalfDay: levelById(3).halfDay!,
    seniorFullDay: levelById(3).fullDay!,
    /** Multi-city Golden Triangle level. */
    goldenTriangle: levelById(16).price,
} as const;

export type GuideCity = {
    key: "agra" | "delhi" | "jaipur";
    city: string;
    image: string;
    /** What the photograph actually shows. */
    imageAlt: string;
    description: string;
    monuments: string[];
    /** The city's own guide page. */
    href: string;
};

export const guideCities: GuideCity[] = [
    {
        key: "agra",
        city: "Agra",
        image: "/images/agra/getty-images-x83xvTdlITo-unsplash.jpg",
        imageAlt: "The Taj Mahal seen from the Yamuna river in Agra",
        description: "Home of the Taj Mahal, Agra Fort and the Mughal monuments along the Yamuna.",
        monuments: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Itimad-ud-Daulah", "Mehtab Garden", "Akbar Tomb", "Taj View Point"],
        href: "/agra-tour-guide",
    },
    {
        key: "delhi",
        city: "Delhi",
        image: "/images/delhi/getty-images-C4Yf3Wbymg8-unsplash.jpg",
        imageAlt: "Humayun's Tomb in Delhi",
        description: "Old Delhi and New Delhi: Mughal forts, mosques and tombs beside the modern capital.",
        monuments: ["Red Fort", "India Gate", "Qutub Minar", "Lotus Temple", "Jama Masjid", "Humayun's Tomb", "Akshardham Temple"],
        href: "/delhi-tour-guide",
    },
    {
        key: "jaipur",
        city: "Jaipur",
        image: "/images/jaipur/getty-images-zlqHXvaEIiI-unsplash.jpg",
        imageAlt: "Jal Mahal, the lake palace in Jaipur",
        description: "The Pink City: hill forts, royal palaces and the old walled town of Rajasthan's capital.",
        monuments: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar", "Nahargarh Fort", "Jal Mahal", "Albert Hall Museum"],
        href: "/jaipur-tour-guide",
    },
];

/** Languages offered in the booking form. `onRequest` ones are arranged, not always on hand. */
export const guideFormLanguages: { value: string; label: string; english: string; onRequest?: boolean }[] = [
    { value: "english", label: "English", english: "English" },
    { value: "french", label: "Français", english: "French" },
    { value: "german", label: "Deutsch", english: "German" },
    { value: "spanish", label: "Español", english: "Spanish" },
    { value: "italian", label: "Italiano", english: "Italian" },
    { value: "russian", label: "Русский", english: "Russian" },
    { value: "japanese", label: "日本語", english: "Japanese", onRequest: true },
];
