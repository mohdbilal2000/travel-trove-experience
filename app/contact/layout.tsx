import { Metadata } from 'next';
import { postalAddressSchema } from '@/lib/siteConfig';
import { generateFAQSchema } from '@/lib/schemaGenerator';
import { homeFaqs } from '@/data/homeFaqs';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
    title: 'Contact Guide India Tours | Get a Free Quote for Your India Tour',
    description: 'Get in touch with Guide India Tours. Call +91 9410000991, WhatsApp us, or fill out the form for a free custom tour quote. Available 24/7. Based in Agra, Uttar Pradesh.',
    alternates: {
        canonical: 'https://www.guideindiatours.com/contact',
        languages: {
            'en': 'https://www.guideindiatours.com/contact',
            'x-default': 'https://www.guideindiatours.com/contact',
        },
    },
    openGraph: {
        title: 'Contact Guide India Tours | Free Custom Tour Quote',
        description: 'Reach Guide India Tours for custom Golden Triangle tour quotes. Call, WhatsApp, or email us. Available 24/7.',
        url: 'https://www.guideindiatours.com/contact',
        siteName: 'Guide India Tours',
        type: 'website',
        images: [{ url: 'https://www.guideindiatours.com/images/og-default.jpg', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact Guide India Tours | Get a Free Tour Quote',
        description: 'Reach out for custom Golden Triangle tour quotes. Available 24/7 via phone, WhatsApp, or email.',
    },
};

const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://www.guideindiatours.com/contact",
    "name": "Contact Guide India Tours",
    "mainEntity": {
        "@type": "TravelAgency",
        "@id": "https://www.guideindiatours.com/#organization",
        "name": "Guide India Tours",
        "url": "https://www.guideindiatours.com",
        "email": "info@guideindiatours.com",
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": siteConfig.phoneE164,
                "contactType": "customer service",
                "availableLanguage": [...siteConfig.languages],
                "areaServed": ["US", "CA", "MX", "GB", "DE", "FR", "ES", "IT", "AU", "IN"]
            },
            {
                "@type": "ContactPoint",
                "telephone": siteConfig.whatsappE164,
                "contactType": "reservations",
                "url": siteConfig.whatsappHref,
                "availableLanguage": ["English"]
            }
        ],
        "address": postalAddressSchema()
    }
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([contactSchema, generateFAQSchema(homeFaqs.slice(0, 4)), {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': 'https://www.guideindiatours.com/contact#webpage',
        'url': 'https://www.guideindiatours.com/contact',
        'dateModified': siteConfig.contentUpdated,
        'isPartOf': { '@id': 'https://www.guideindiatours.com/#website' },
        'about': { '@id': 'https://www.guideindiatours.com/#organization' },
        'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['main h1', 'main h2', 'main h3 + p'] },
    }]) }}
            />
            {children}
        </>
    );
}
