
/**
 * Schema.org JSON-LD generators for SEO
 * This utility helps create structured data for various entity types
 */
import { siteConfig, postalAddressSchema } from "./siteConfig";

export type Organization = {
  name: string;
  url: string;
  logo?: string;
  description?: string;
  address?: {
    street: string;
    locality: string;
    region?: string;
    postalCode: string;
    country: string;
  };
  contactPoint?: {
    telephone: string;
    email?: string;
    contactType?: string;
  };
  sameAs?: string[];
};

export type TourPackage = {
  name: string;
  description: string;
  price: string;
  currency?: string;
  image?: string;
  duration?: string;
  itinerary?: Array<{
    title: string;
    description: string;
  }>;
  destinations?: string[];
  url?: string;
  reviews?: Array<{
    author: string;
    rating: number;
    reviewBody: string;
    datePublished: string;
  }>;
};

export type FAQ = {
  question: string;
  answer: string;
};

/**
 * Generate Organization schema
 */
export const generateOrganizationSchema = (org: Organization) => {
  const schema: any = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": org.name,
    "url": org.url,
    "description": org.description,
    "logo": org.logo
  };

  if (org.address) {
    schema["address"] = {
      "@type": "PostalAddress",
      "streetAddress": org.address.street,
      "addressLocality": org.address.locality,
      "addressRegion": org.address.region,
      "postalCode": org.address.postalCode,
      "addressCountry": org.address.country
    };
  }

  if (org.contactPoint) {
    schema["contactPoint"] = {
      "@type": "ContactPoint",
      "telephone": org.contactPoint.telephone,
      "contactType": org.contactPoint.contactType || "customer service",
      "email": org.contactPoint.email
    };
  }

  if (org.sameAs && org.sameAs.length > 0) {
    schema["sameAs"] = org.sameAs;
  }

  return schema;
};

/**
 * Generate Local Business schema (Travel Agency)
 */
export const generateTravelAgencySchema = (
  org: Organization,
  openingHours?: Array<{
    days: string[];
    opens: string;
    closes: string;
  }>,
  geo?: { lat: string; long: string }
) => {
  const schema: any = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": org.name,
    "url": org.url,
    "description": org.description,
    "logo": org.logo
  };

  if (org.address) {
    schema["address"] = {
      "@type": "PostalAddress",
      "streetAddress": org.address.street,
      "addressLocality": org.address.locality,
      "addressRegion": org.address.region,
      "postalCode": org.address.postalCode,
      "addressCountry": org.address.country
    };
  }

  if (org.contactPoint) {
    schema["telephone"] = org.contactPoint.telephone;
    schema["email"] = org.contactPoint.email;
  }

  if (openingHours && openingHours.length > 0) {
    schema["openingHoursSpecification"] = openingHours.map(hours => ({
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": hours.days,
      "opens": hours.opens,
      "closes": hours.closes
    }));
  }

  if (geo) {
    schema["geo"] = {
      "@type": "GeoCoordinates",
      "latitude": geo.lat,
      "longitude": geo.long
    };
  }

  return schema;
};

/**
 * Generate TouristTrip schema for tour packages
 */
export const generateTourPackageSchema = (
  tour: TourPackage,
  organization: { name: string; url: string }
) => {
  // Strip currency symbols/words to a bare number. Quote-only tours
  // ("Custom Quote") have no numeric price — emitting price:"" is INVALID
  // schema.org and trips Google's Rich Results, so we omit price entirely and
  // only advertise price/currency when a real number exists.
  // Take the first currency amount only ("$799 per adult (kids under 12)" → 799, not 79912).
  const numericPrice = (tour.price.match(/\$\s?([\d,]+(?:\.\d+)?)/)?.[1] ?? '').replace(/,/g, '');
  const offer: any = {
    "@type": "Offer",
    "name": tour.name,
    "availability": "https://schema.org/InStock",
    "validFrom": new Date().toISOString().split('T')[0]
  };
  if (numericPrice) {
    offer.price = numericPrice;
    offer.priceCurrency = tour.currency || "USD";
  }

  const schema: any = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": tour.name,
    "description": tour.description,
    "inLanguage": "en",
    "provider": { "@id": "https://www.guideindiatours.com/#organization" },
    "tourOperator": {
      "@type": "TravelAgency",
      "name": organization.name,
      "url": organization.url
    },
    "offers": offer
  };

  if (tour.url) {
    schema["url"] = tour.url;
  }

  if (tour.image) {
    schema["image"] = tour.image;
  }

  if (tour.reviews && tour.reviews.length > 0) {
    schema["review"] = tour.reviews.map(r => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.author },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.rating.toString(),
        "bestRating": "5",
        "worstRating": "1"
      },
      "reviewBody": r.reviewBody,
      "datePublished": r.datePublished
    }));
  }

  if (tour.itinerary && tour.itinerary.length > 0) {
    schema["itinerary"] = {
      "@type": "ItemList",
      "itemListElement": tour.itinerary.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.title,
        "description": item.description
      }))
    };
  }

  if (tour.destinations && tour.destinations.length > 0) {
    schema["touristType"] = ["Sightseeing", "Cultural", "Historical"];
    schema["touristDestination"] = tour.destinations.map(destination => ({
      "@type": "TouristDestination",
      "name": destination
    }));
  }

  return schema;
};

/**
 * Generate FAQ schema
 */
export const generateFAQSchema = (faqs: FAQ[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["main h2", "main h3", "main h4", "[role='region']"]
    },
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

/**
 * Generate BreadcrumbList schema
 */
export const generateBreadcrumbSchema = (
  items: Array<{ name: string; url: string }>
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};

/**
 * Generate Review schema
 */
export type ReviewData = {
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
  tourName?: string;
};

export const generateReviewSchema = (review: ReviewData) => {
  return {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": review.author
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating.toString(),
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": review.reviewBody,
    "datePublished": review.datePublished,
    ...(review.tourName && { "itemReviewed": { "@type": "TouristTrip", "name": review.tourName } })
  };
};

/**
 * Generate AggregateRating schema
 */
export const generateAggregateRatingSchema = (
  ratingValue: string,
  reviewCount: string,
  itemName: string,
  itemType: string = "TravelAgency"
) => {
  return {
    "@type": "AggregateRating",
    "ratingValue": ratingValue,
    "reviewCount": reviewCount,
    "bestRating": "5",
    "worstRating": "1",
    "itemReviewed": {
      "@type": itemType,
      "name": itemName
    }
  };
};

/**
 * Generate TouristDestination schema for city cluster pages
 */
export const generateTouristDestinationSchema = (destination: {
  name: string;
  description: string;
  url: string;
  image?: string;
  containedInPlace?: string;
  geo?: { lat: string; long: string };
}) => {
  const schema: any = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "@id": `https://www.guideindiatours.com/${destination.url}#destination`,
    "name": destination.name,
    "description": destination.description,
    "url": `https://www.guideindiatours.com/${destination.url}`,
    "touristType": ["Cultural tourism", "Heritage tourism", "Historical tourism"],
    "inLanguage": "en",
  };

  if (destination.image) {
    schema["image"] = destination.image;
  }

  if (destination.containedInPlace) {
    schema["containedInPlace"] = {
      "@type": "Country",
      "name": destination.containedInPlace
    };
  }

  if (destination.geo) {
    schema["geo"] = {
      "@type": "GeoCoordinates",
      "latitude": destination.geo.lat,
      "longitude": destination.geo.long
    };
  }

  return schema;
};

/**
 * Generate Article schema for blog posts
 */
export const generateArticleSchema = (article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  author: string;
  category?: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "url": article.url,
    "image": article.image,
    "datePublished": article.datePublished,
    "dateModified": article.datePublished,
    "inLanguage": "en",
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.guideindiatours.com/#organization",
      "name": "Guide India Tours",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.guideindiatours.com/logo.png"
      }
    },
    ...(article.category && { "articleSection": article.category }),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": article.url
    }
  };
};

/**
 * Generate connected @graph schema for global site identity
 */
export const generateConnectedGraphSchema = () => {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": "https://www.guideindiatours.com/#organization",
        "name": "Guide India Tours",
        "alternateName": "Golden Triangle Tours Specialist",
        "url": "https://www.guideindiatours.com",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://www.guideindiatours.com/#logo",
          "url": "https://www.guideindiatours.com/logo.png",
          "contentUrl": "https://www.guideindiatours.com/logo.png",
          "caption": "Guide India Tours Logo"
        },
        "image": "https://www.guideindiatours.com/images/og-default.jpg",
        "description": siteConfig.description,
        "foundingDate": siteConfig.foundingDate,
        "priceRange": "$$$",
        // Profiles of this same business only (never a marketplace category page).
        "sameAs": [
          siteConfig.social.googleMaps,
          siteConfig.social.tripadvisor,
          siteConfig.social.trustpilot
        ],
        "slogan": "Experience India's Golden Triangle with Expert Guides",
        "currenciesAccepted": "USD, EUR, GBP, INR",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer, UPI",
        "address": postalAddressSchema(),
        "telephone": siteConfig.phoneE164,
        "email": siteConfig.email,
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": siteConfig.phoneE164,
            "contactType": "customer service",
            "email": siteConfig.email,
            "areaServed": ["US", "CA", "MX", "GB", "DE", "FR", "ES", "IT", "AU", "IN"],
            "availableLanguage": [...siteConfig.languages]
          },
          {
            "@type": "ContactPoint",
            "telephone": siteConfig.whatsappE164,
            "contactType": "reservations",
            "url": siteConfig.whatsappHref,
            "availableLanguage": ["English"]
          }
        ],
        "knowsLanguage": [...siteConfig.languages],
        "hasMap": siteConfig.social.googleMaps,
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": siteConfig.geo.latitude,
          "longitude": siteConfig.geo.longitude
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": siteConfig.rating.value,
          "reviewCount": siteConfig.rating.count,
          "bestRating": siteConfig.rating.best
        },
        "areaServed": [
          { "@type": "City", "name": "Agra", "containedInPlace": { "@type": "State", "name": "Uttar Pradesh" } },
          { "@type": "City", "name": "Delhi" },
          { "@type": "City", "name": "Jaipur", "containedInPlace": { "@type": "State", "name": "Rajasthan" } },
          { "@type": "City", "name": "Udaipur", "containedInPlace": { "@type": "State", "name": "Rajasthan" } },
          { "@type": "City", "name": "Jaisalmer", "containedInPlace": { "@type": "State", "name": "Rajasthan" } },
          { "@type": "Place", "name": "Tajganj, Agra" },
          { "@type": "Place", "name": "Fatehpur Sikri" },
          { "@type": "Place", "name": "Sikandra, Agra" },
          { "@type": "Place", "name": "Etmadpur" },
          { "@type": "State", "name": "Uttar Pradesh" },
          { "@type": "State", "name": "Rajasthan" },
          { "@type": "Country", "name": "India" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "India Tour Packages",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Golden Triangle Tours" } },
            { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Same Day Agra Tours" } },
            { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Delhi Sightseeing Tours" } },
            { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Jaipur Heritage Tours" } }
          ]
        },
        "knowsAbout": [
          "Golden Triangle Tours",
          "Taj Mahal Tours",
          "Delhi Sightseeing",
          "Jaipur Heritage Tours",
          "India Private Tours"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.guideindiatours.com/#website",
        "url": "https://www.guideindiatours.com",
        "name": "Guide India Tours",
        "publisher": { "@id": "https://www.guideindiatours.com/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.guideindiatours.com/plans?city={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };
};
