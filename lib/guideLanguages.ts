import { siteConfig } from "@/lib/siteConfig";

/** "English, French and German" from a list; pass "or" for "English, French or German". */
export const sentenceList = (items: readonly string[], joiner: "and" | "or" = "and"): string =>
    items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${joiner} ${items[items.length - 1]}`;

/**
 * Guide languages as a visitor from abroad asks about them: the company's list
 * (lib/siteConfig.ts, mirrored in marketing/facts.md) without Hindi.
 */
export const guideLanguages = siteConfig.languages.filter((l) => l !== "Hindi");

/** "English, French, German, Spanish, Italian and Russian" */
export const guideLanguagesAnd = sentenceList(guideLanguages);
/** "English, French, German, Spanish, Italian or Russian" */
export const guideLanguagesOr = sentenceList(guideLanguages, "or");
/** "Japanese, Chinese, Portuguese, Korean and Malay" */
export const onRequestLanguagesAnd = sentenceList(siteConfig.languagesOnRequest);
