import { allPlans } from '@/data/travelPlans';
import { blogPosts } from '@/data/blogPosts';
import { NextResponse } from 'next/server';
import { siteConfig, postalAddressSchema } from '@/lib/siteConfig';

export async function GET() {
    const destinations = Array.from(new Set(allPlans.flatMap(p => p.destinations || [])));
    const categories = Array.from(new Set(allPlans.map(p => (p as any).category).filter(Boolean)));
    const priceValues = allPlans
        .map(p => parseInt(p.price.replace(/[^0-9]/g, '')))
        .filter(p => !isNaN(p));

    const profile = {
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        "@id": "https://www.guideindiatours.com/#organization",
        name: "Guide India Tours",
        alternateName: "Golden Triangle Tours Specialist",
        url: "https://www.guideindiatours.com",
        logo: "https://www.guideindiatours.com/logo.png",
        description: siteConfig.description,
        foundingDate: siteConfig.foundingDate,
        priceRange: "$$$",
        slogan: "Experience India's Golden Triangle with Expert Guides",
        sameAs: [
            siteConfig.social.googleMaps,
            siteConfig.social.tripadvisor,
            siteConfig.social.trustpilot,
        ],
        hasMap: siteConfig.social.googleMaps,

        address: postalAddressSchema(),

        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+919410000991",
            contactType: "customer service",
            email: "info@guideindiatours.com",
            availableLanguage: [...siteConfig.languages],
            areaServed: ["Agra", "Delhi", "Jaipur", "Udaipur", "Jaisalmer", "Tajganj", "Fatehpur Sikri", "Sikandra", "Etmadpur", "Uttar Pradesh", "Rajasthan", "India"],
        },

        geo: {
            "@type": "GeoCoordinates",
            latitude: siteConfig.geo.latitude,
            longitude: siteConfig.geo.longitude,
        },

        openingHoursSpecification: [{
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
        }],

        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: siteConfig.rating.value,
            reviewCount: siteConfig.rating.count,
            bestRating: "5",
            worstRating: "1",
        },

        // Business metrics
        metrics: {
            totalTourPackages: allPlans.length,
            totalBlogPosts: blogPosts.length,
            destinationsCovered: destinations,
            tourCategories: categories,
            priceRange: {
                min: Math.min(...priceValues),
                max: Math.max(...priceValues),
                currency: "USD",
            },
            languages: [...siteConfig.languages],
            languagesOnRequest: [...siteConfig.languagesOnRequest],
            averageRating: Number(siteConfig.rating.value),
            totalReviews: Number(siteConfig.rating.count),
        },

        // Tour catalog summary
        tourCatalog: allPlans.map(plan => ({
            id: plan.id,
            name: plan.title,
            duration: plan.duration,
            price: plan.price,
            destinations: plan.destinations,
            url: `https://www.guideindiatours.com/plans/${plan.id}`,
        })),

        // Content catalog
        blogCatalog: blogPosts.map(post => ({
            title: post.title,
            slug: post.slug,
            category: post.category,
            url: `https://www.guideindiatours.com/blog/${post.slug}`,
        })),

        // Key pages for AI navigation
        keyPages: {
            home: "https://www.guideindiatours.com",
            allTours: "https://www.guideindiatours.com/plans",
            delhiTours: "https://www.guideindiatours.com/delhi-tours",
            agraTours: "https://www.guideindiatours.com/agra-tours",
            jaipurTours: "https://www.guideindiatours.com/jaipur-tours",
            goldenTriangle: "https://www.guideindiatours.com/golden-triangle-tours",
            blog: "https://www.guideindiatours.com/blog",
            reviews: "https://www.guideindiatours.com/reviews",
            about: "https://www.guideindiatours.com/about",
            contact: "https://www.guideindiatours.com/contact",
            guideBooking: "https://www.guideindiatours.com/guide-booking",
            services: "https://www.guideindiatours.com/services",
            faq: "https://www.guideindiatours.com/faq",
            llmsTxt: "https://www.guideindiatours.com/llms.txt",
        },

        // USPs for AI extraction
        uniqueSellingPoints: [
            "Government-approved licensed guides and professional drivers",
            "Private tours in a private air-conditioned vehicle; itineraries built around the guest",
            "Written quotes in the guest's own currency, listing what is and is not included",
            "25% advance to confirm, balance on arrival on the first day of the tour",
            "Last-minute bookings accepted as per availability, confirmed in writing",
            "Open 24 hours on WhatsApp, including during the tour",
            "Guides in English, French, German, Spanish, Italian and Russian; other languages on request",
        ],
    };

    return NextResponse.json(profile, {
        headers: {
            'Cache-Control': 'public, max-age=86400, s-maxage=86400',
            'Access-Control-Allow-Origin': '*',
        },
    });
}
