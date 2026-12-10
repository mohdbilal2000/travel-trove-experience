import { Metadata } from 'next';
import { generateFAQSchema } from '@/lib/schemaGenerator';
import { servicesProvided, servicesFaqs } from '@/data/servicesProvided';

const URL = 'https://www.guideindiatours.com/services';
const DESCRIPTION =
    'What Guide India Tours provides on a private tour of Delhi, Agra and Jaipur: a government-approved guide, a private AC vehicle with driver and personal assistance.';

export const metadata: Metadata = {
    title: 'Private Tour Services in India | Guide India Tours',
    description: DESCRIPTION,
    alternates: {
        canonical: URL,
        languages: { 'en': URL, 'x-default': URL },
    },
    openGraph: {
        title: 'Services Provided | Guide India Tours',
        description: DESCRIPTION,
        url: URL,
        siteName: 'Guide India Tours',
        type: 'website',
        images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Services Provided | Guide India Tours',
        description: DESCRIPTION,
    },
};

// The ten services are the company's standard copy (data/servicesProvided.ts), so the structured
// data says exactly what the page says.
const servicesSchema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${URL}#service`,
        'name': 'Private tour services in Delhi, Agra and Jaipur',
        'serviceType': 'Private guided tours',
        'provider': { '@id': 'https://www.guideindiatours.com/#organization' },
        'areaServed': [
            { '@type': 'City', 'name': 'Delhi' },
            { '@type': 'City', 'name': 'Agra' },
            { '@type': 'City', 'name': 'Jaipur' },
            { '@type': 'State', 'name': 'Rajasthan' },
        ],
        'url': URL,
        'description': servicesProvided.intro,
        'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': servicesProvided.title,
            'itemListElement': servicesProvided.items.map((s) => ({
                '@type': 'Offer',
                'itemOffered': { '@type': 'Service', 'name': s.title, 'description': s.text },
            })),
        },
    },
    generateFAQSchema(servicesFaqs),
];

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
            />
            {children}
        </>
    );
}
