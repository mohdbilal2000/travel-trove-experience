import { siteConfig } from "@/lib/siteConfig";

/**
 * Who a blog post is by: one answer for the byline and for the Article structured data.
 *
 * Posts written by the scheduled blog task and in owner sessions are by the company; older
 * posts carry the lead guide's name. A company must never be marked up as a Person, given a
 * guide's job title or linked to a person's profile, so every blog template reads this
 * instead of building its own author block.
 */
const BASE_URL = "https://www.guideindiatours.com";

/** People with a profile page on the site. Add a person here before using their name as an author. */
const PEOPLE: Record<string, { href: string; role: string; jobTitle: string }> = {
    "Avneesh Dixit": {
        href: "/about/avneesh-dixit",
        role: "Government-approved guide, Agra",
        jobTitle: "Government-Approved Tour Guide",
    },
};

export interface BlogAuthor {
    name: string;
    /** Where the byline links. */
    href: string;
    /** Short line after the name in English; null when there is nothing verified to say. */
    role: string | null;
    isPerson: boolean;
    /** The `author` value for Article / BlogPosting JSON-LD. */
    schema: Record<string, unknown>;
}

export function blogAuthor(name?: string): BlogAuthor {
    const known = name ? PEOPLE[name] : undefined;
    if (name && known) {
        return {
            name,
            href: known.href,
            role: known.role,
            isPerson: true,
            schema: {
                "@type": "Person",
                name,
                url: `${BASE_URL}${known.href}`,
                jobTitle: known.jobTitle,
                worksFor: { "@id": `${BASE_URL}/#organization` },
            },
        };
    }
    if (name && name !== siteConfig.name) {
        // A named person without a profile page: say only the name.
        return { name, href: "/about", role: null, isPerson: true, schema: { "@type": "Person", name } };
    }
    return {
        name: siteConfig.name,
        href: "/about",
        role: "Private tour operator, Agra",
        isPerson: false,
        schema: { "@type": "Organization", "@id": `${BASE_URL}/#organization`, name: siteConfig.name, url: BASE_URL },
    };
}
