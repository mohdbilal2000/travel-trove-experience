import { MetadataRoute } from 'next';
import { allPlans } from '@/data/travelPlans';
import { countries } from '@/data/countries';
import { numericPrice } from '@/lib/planPrice';
import { blogPosts } from '@/data/blogPosts';
import { siteConfig } from '@/lib/siteConfig';
import { FAQ_LAST_UPDATED } from '@/data/faqs';
import { guideLangs } from '@/data/multilingualGuide';
import { blogTranslations, getTranslationsFor } from '@/data/blogTranslations';

const BASE_URL = 'https://www.guideindiatours.com';

export default function sitemap(): MetadataRoute.Sitemap {
    // One stable date (the day the site content was last reviewed) instead of "now":
    // a lastmod that changes on every request tells crawlers nothing.
    const updated = new Date(`${siteConfig.contentUpdated}T00:00:00Z`).toISOString();

    // Static pages
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/plans`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/services`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/about/avneesh-dixit`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/guide-booking`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/reviews`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/faq`,
            lastModified: new Date(FAQ_LAST_UPDATED).toISOString(),
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        // Landing pages for buying searches, country pages and localised ticket pages
        ...[
            ['same-day-agra-tour-from-delhi', 0.9],
            ['taj-mahal-sunrise-tour', 0.9],
            ['rajasthan-golden-triangle-tour', 0.9],
            ['last-minute-golden-triangle-tour', 0.9],
            ['golden-triangle-photography-tour', 0.9],
            ['private-guided-tours-india', 0.9],
            ['golden-triangle-tour-from-bangalore', 0.8],
            ['plan-your-trip', 0.8],
            ...countries.map((c) => [`plan-your-trip/${c.slug}`, 0.7] as [string, number]),
            ['de/taj-mahal-eintritt', 0.7],
            ['es/entradas-taj-mahal', 0.7],
        ].map(([path, priority]) => ({
            url: `${BASE_URL}/${path}`,
            lastModified: updated,
            changeFrequency: 'monthly' as const,
            priority: priority as number,
        })),
        // City cluster pages
        {
            url: `${BASE_URL}/delhi-tours`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/agra-tours`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/agra-tour-guide`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/golden-triangle-tour-cost`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/jaipur-tour-guide`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/delhi-tour-guide`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/private-vs-group-tour`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        // Multilingual guide landing pages
        ...guideLangs.map(({ code: lang }) => ({
            url: `${BASE_URL}/guide/${lang}`,
            lastModified: updated,
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        })),
        {
            url: `${BASE_URL}/jaipur-tours`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/golden-triangle-tours`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        // Taj Mahal authority hub
        {
            url: `${BASE_URL}/taj-mahal-guide`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/taj-mahal-tickets`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/taj-mahal-online-ticket-booking`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/taj-mahal-opening-hours`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/taj-mahal-sunrise-guide`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/taj-mahal-photography-guide`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/taj-mahal-dress-code`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/taj-mahal-best-time-to-visit`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        // City-to-Agra pages
        {
            url: `${BASE_URL}/delhi-to-agra-tour`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/delhi-to-agra-by-road`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/jaipur-to-agra-tour`,
            lastModified: updated,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        // Founder authority
        {
            url: `${BASE_URL}/about/bilal`,
            lastModified: updated,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        // Legal pages
        {
            url: `${BASE_URL}/privacy-policy`,
            lastModified: updated,
            changeFrequency: 'yearly',
            priority: 0.2,
        },
        {
            url: `${BASE_URL}/terms-of-service`,
            lastModified: updated,
            changeFrequency: 'yearly',
            priority: 0.2,
        },
        {
            url: `${BASE_URL}/refund-policy`,
            lastModified: updated,
            changeFrequency: 'yearly',
            priority: 0.2,
        },
    ];

    // Tour plan pages
    // Plans without a fixed price are noindexed on their own pages, so they stay out of the sitemap too.
    const planPages: MetadataRoute.Sitemap = allPlans.filter((plan) => numericPrice(plan.price) !== null).map((plan) => ({
        url: `${BASE_URL}/plans/${plan.id}`,
        lastModified: updated,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    // Blog post pages
    const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => {
        const translated = getTranslationsFor(post.slug);
        return {
            url: `${BASE_URL}/blog/${post.slug}`,
            lastModified: new Date(post.updatedDate || post.publishedDate).toISOString(),
            changeFrequency: 'monthly' as const,
            priority: post.quickAnswer ? 0.8 : 0.7,
            ...(translated.length > 0 && {
                alternates: {
                    languages: {
                        en: `${BASE_URL}/blog/${post.slug}`,
                        ...Object.fromEntries(translated.map((s) => [s.lang, `${BASE_URL}/blog/${s.lang}/${s.slug}`])),
                    },
                },
            }),
        };
    });

    // Translated blog posts, each with reciprocal hreflang alternates.
    const blogTranslationPages: MetadataRoute.Sitemap = blogTranslations.map((tr) => {
        const original = blogPosts.find((p) => p.slug === tr.postSlug);
        const languages: Record<string, string> = { en: `${BASE_URL}/blog/${tr.postSlug}` };
        getTranslationsFor(tr.postSlug).forEach((s) => { languages[s.lang] = `${BASE_URL}/blog/${s.lang}/${s.slug}`; });
        return {
            url: `${BASE_URL}/blog/${tr.lang}/${tr.slug}`,
            lastModified: new Date(original?.updatedDate || original?.publishedDate || Date.now()),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
            alternates: { languages },
        };
    });

    return [...staticPages, ...planPages, ...blogPages, ...blogTranslationPages];
}
