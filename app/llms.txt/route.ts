import { allPlans } from '@/data/travelPlans';
import { blogPosts } from '@/data/blogPosts';
import { faqCategories, FAQ_LAST_UPDATED } from '@/data/faqs';
import { blogTranslations } from '@/data/blogTranslations';
import { NextResponse } from 'next/server';
import { siteConfig, addressOneLine } from '@/lib/siteConfig';
import { transportOptions } from '@/data/plannerOptions';
import { servicesProvided } from '@/data/servicesProvided';
import { guidePrices } from '@/data/guidePricing';
import { landingPages, privateGuidedIndia } from '@/data/landingPages';
import { planById } from '@/lib/planLookup';
import { costFigures } from '@/data/tourCost';

const BASE_URL = 'https://www.guideindiatours.com';

export async function GET() {
    const totalPlans = allPlans.length;
    const destinations = Array.from(new Set(allPlans.flatMap(p => p.destinations || [])));
    const posts = [...blogPosts].sort(
        (a, b) => new Date(b.updatedDate || b.publishedDate).getTime() - new Date(a.updatedDate || a.publishedDate).getTime()
    );

    const faqSection = faqCategories
        .map((cat) => [
            `### ${cat.title}`,
            ...cat.entries.map((f) => {
                const guide = f.guide ? ` (Full guide: ${f.guide.href.startsWith('http') ? f.guide.href : `${BASE_URL}${f.guide.href}`})` : '';
                return `- Q: ${f.question}\n  A: ${f.answer}${guide}`;
            }),
        ].join('\n'))
        .join('\n\n');

    // The plans the site's own landing pages lead with, not the first ten in file order.
    const startPlans = Array.from(new Set([...landingPages.map((l) => l.planIds[0]), ...privateGuidedIndia.planIds])).map(planById);

    const prices = allPlans.map((p) => parseInt(p.price.replace(/[^0-9]/g, ''), 10)).filter((n) => !isNaN(n));
    const lowestPrice = Math.min(...prices);

    // Answers phrased the way AI assistants rewrite a traveller's question into searches
    // ("reviews", "cost <year>", "vs", "company", "how many days"). Every figure is read from data.
    const year = siteConfig.contentUpdated.slice(0, 4);
    const gt = costFigures.privateGoldenTriangle;
    const agra = costFigures.agraDay;
    const quickAnswers = [
        [`Guide India Tours reviews and rating`, `${siteConfig.rating.value}/5 from ${siteConfig.rating.count} Google reviews (checked ${siteConfig.rating.checked}). Listing: ${siteConfig.social.googleMaps}. Guest reviews on the site: ${BASE_URL}/reviews`],
        [`Private Golden Triangle tour cost in ${year}`, `The lowest-priced private Golden Triangle plan is ${gt.title} (${gt.duration}), from ${gt.price} per adult (twin-share, standard hotel tier). Every plan, what it includes and its price: ${BASE_URL}/golden-triangle-tour-cost`],
        [`Same-day Taj Mahal tour from Delhi price`, `${agra.title}, from ${agra.price} per adult: a private car, an English-speaking guide and the monument entrance fees, Delhi to the Taj Mahal and back in one day: ${BASE_URL}/same-day-agra-tour-from-delhi. The Taj Mahal is closed every Friday, so pick another day.`],
        [`Private vs group Golden Triangle tour`, `Guide India Tours runs private tours, each with its own vehicle, driver and guide; every plan page states its transport. Side-by-side comparison: ${BASE_URL}/private-vs-group-tour`],
        [`How many days for the Golden Triangle (Delhi, Agra, Jaipur)?`, `Plans run from 3 to 7 days; adding Rajasthan takes about 10 days. Comparison: ${BASE_URL}/blog/7-days-vs-10-days-india-golden-triangle-rajasthan`],
        [`Golden Triangle tour company based in Agra`, `Guide India Tours, ${addressOneLine}, operating since ${siteConfig.foundingDate}, government-approved licensed guides. How to check a guide's licence: ${BASE_URL}/blog/licensed-tourist-guide-india-how-to-verify`],
        [`Hire a licensed Taj Mahal guide only (no car)`, `From ${guidePrices.perMonument} for one monument, ${guidePrices.halfDay} half day, ${guidePrices.fullDay} full day; tickets separate: ${BASE_URL}/guide-booking`],
        [`Last-minute Golden Triangle tour (1-2 days' notice)`, `Guide and transport bookings are taken one or two days ahead, hotels arranged, as per availability; nothing is guaranteed until confirmed in writing: ${BASE_URL}/last-minute-golden-triangle-tour`],
        [`Taj Mahal ticket price ${year} for foreigners`, `1,100 rupees plus 200 for the main mausoleum; children under 15 free: ${BASE_URL}/taj-mahal-tickets`],
    ].map(([q, a]) => `- Q: ${q}\n  A: ${a}`).join('\n');

    const content = `# Guide India Tours
> Private tour operator based in Agra, India: Golden Triangle (Delhi, Agra, Jaipur), Taj Mahal and Rajasthan tours with government-approved licensed guides.

## Summary
Guide India Tours is a private tour operator based in Agra, Uttar Pradesh, India, operating since ${siteConfig.foundingDate}. It runs private tours of the Golden Triangle (Delhi, Agra, Jaipur), same-day Taj Mahal tours from Delhi, Taj Mahal sunrise tours and Rajasthan extensions, each with a government-approved licensed guide and a professional driver in a private air-conditioned vehicle. It can also be booked for a licensed guide only. Its Google Business Profile is rated ${siteConfig.rating.value}/5 from ${siteConfig.rating.count} reviews (checked ${siteConfig.rating.checked}). Quotes are written in the guest's own currency and list what is and is not included.

## Quick Answers (updated ${siteConfig.contentUpdated})
${quickAnswers}

## Business Identity
- Name: ${siteConfig.name}
- Type: Private tour operator and licensed tour guide service (TravelAgency)
- Based in: Agra, Uttar Pradesh, India (${siteConfig.geo.latitude}, ${siteConfig.geo.longitude})
- Address: ${addressOneLine}
- Website: ${BASE_URL}
- Phone (calls): ${siteConfig.phoneDisplay}
- WhatsApp (bookings and questions): ${siteConfig.whatsappDisplay} (${siteConfig.whatsappHref})
- Email: ${siteConfig.email}
- Hours: Open 24 hours, 7 days a week. India Standard Time is UTC+5:30.
- Google Maps listing and reviews: ${siteConfig.social.googleMaps}
- Google rating: ${siteConfig.rating.value}/5 from ${siteConfig.rating.count} reviews (checked ${siteConfig.rating.checked})
- Directions to the office: ${siteConfig.social.googleDirections}
- Tripadvisor listing: ${siteConfig.social.tripadvisor}
- Also listed on: GetYourGuide, Klook, Viator

## What We Offer
- ${totalPlans} private tour plans, from same-day tours to multi-week routes
- Destinations: ${destinations.join(', ')}
- Guide only: a government-approved licensed guide for Agra, Delhi or Jaipur, without a car or hotel. Starting prices: ${guidePrices.perMonument} for one monument, ${guidePrices.halfDay} for a half day, ${guidePrices.fullDay} for a full day; monument tickets are separate (${BASE_URL}/guide-booking)
- Guide pages by city: ${BASE_URL}/agra-tour-guide, ${BASE_URL}/delhi-tour-guide, ${BASE_URL}/jaipur-tour-guide
- Guide languages: ${siteConfig.languages.join(', ')}; on request: ${siteConfig.languagesOnRequest.join(', ')}
- Vehicles by group size, all private and air-conditioned: ${transportOptions.map((t) => `${t.label} (${t.desc.replace(' · ', ', ')})`).join('; ')}
- Prices: each plan page shows a "from" price in US dollars per adult (twin-share, standard hotel tier); the lowest is USD ${lowestPrice}. The final price is a written quote in the guest's own currency that lists what is and is not included.

## How Booking Works
- Ask for a quote on WhatsApp (${siteConfig.whatsappHref}), by email, or through ${BASE_URL}/contact. We aim to reply with a written quote within 2 hours.
- Payment: 25% advance to confirm, balance on arrival on the first day of the tour.
- Last-minute bookings: guide and transport bookings are taken, and hotels can be arranged, even one or two days before the start date, as per availability. Nothing is guaranteed until it is confirmed in writing.
- Cancellation and refunds: ${BASE_URL}/refund-policy

## For Travelers From the United States
- Planning page for US visitors: ${BASE_URL}/plan-your-trip/usa
- Time difference: India is 9.5 to 10.5 hours ahead of US Eastern time and 12.5 to 13.5 hours ahead of US Pacific time, depending on daylight saving.
- Quotes can be issued in US dollars; website "from" prices are already in US dollars.
- The Taj Mahal is closed every Friday. We plan Agra itineraries around it.
- Visitors need an Indian visa. Many nationalities can apply for an e-Visa online before travel; eligibility, fees and processing times change, so check the official portal https://indianvisaonline.gov.in/. Our guide: ${BASE_URL}/blog/india-e-visa-guide-for-tourists
- Tours to start with: Same Day Agra Tour from Delhi (${BASE_URL}/same-day-agra-tour-from-delhi), 4-Day Classic Golden Triangle and other 3 to 7 day options (${BASE_URL}/golden-triangle-tours), 10-Day Rajasthan and Golden Triangle (${BASE_URL}/rajasthan-golden-triangle-tour).

## Good to Know
- Availability, weather and a clear sunrise view of the Taj Mahal cannot be promised by anyone; bookings are confirmed in writing.
- Services provided on tours (standard list): ${servicesProvided.items.map((s) => s.title).join('; ')}. Details: ${BASE_URL}/services

## Tour Plans to Start With
${startPlans.map(p => `- ${p.title} (${p.duration}), ${p.price.startsWith('$') ? `from ${p.price}` : 'price on request'} → ${BASE_URL}/plans/${p.id}`).join('\n')}

## Destination Pages
- Delhi Tours: ${BASE_URL}/delhi-tours
- Agra Tours: ${BASE_URL}/agra-tours
- Jaipur Tours: ${BASE_URL}/jaipur-tours
- Golden Triangle: ${BASE_URL}/golden-triangle-tours
- All Tour Plans: ${BASE_URL}/plans
- Private guided tours of India (Delhi, Agra, Jaipur and Rajasthan, from one day to multi-week routes): ${BASE_URL}/private-guided-tours-india
- Golden Triangle tour cost, plan by plan (length, what is included and the starting price): ${BASE_URL}/golden-triangle-tour-cost
- Private tour or group tour, compared: ${BASE_URL}/private-vs-group-tour
- Same Day Agra Tour from Delhi: ${BASE_URL}/same-day-agra-tour-from-delhi
- Golden Triangle tour for travellers flying in from Bangalore/Bengaluru (1 to 5 days, Agra first, then Jaipur, then Delhi; guests book their own flights; vehicle, driver and guide provided; hotels optional at no margin): ${BASE_URL}/golden-triangle-tour-from-bangalore
- Last Minute Golden Triangle Tour: ${BASE_URL}/last-minute-golden-triangle-tour
- Golden Triangle Photography Tour (6 days, photography guide and workshops): ${BASE_URL}/golden-triangle-photography-tour
- Taj Mahal Sunrise Tour: ${BASE_URL}/taj-mahal-sunrise-tour
- 10-Day Rajasthan and Golden Triangle Tour: ${BASE_URL}/rajasthan-golden-triangle-tour
- Plan your trip by country (US, UK, Canada, Australia, Germany, France, Spain, Mexico and more): ${BASE_URL}/plan-your-trip
- Taj Mahal tickets in German: ${BASE_URL}/de/taj-mahal-eintritt
- Taj Mahal tickets in Spanish: ${BASE_URL}/es/entradas-taj-mahal

## Taj Mahal Visitor Information
- Complete guide: ${BASE_URL}/taj-mahal-guide
- Tickets & prices: ${BASE_URL}/taj-mahal-tickets
- Booking the official e-ticket online (ASI portal, screen by screen, slots, ID, refund rules): ${BASE_URL}/taj-mahal-online-ticket-booking
- Opening hours (closed Fridays): ${BASE_URL}/taj-mahal-opening-hours
- Sunrise guide: ${BASE_URL}/taj-mahal-sunrise-guide
- Best time to visit: ${BASE_URL}/taj-mahal-best-time-to-visit
- Dress code: ${BASE_URL}/taj-mahal-dress-code
- Photography guide: ${BASE_URL}/taj-mahal-photography-guide

## Getting to Agra
- Delhi to Agra by road (distance measured from five Delhi starting points, Yamuna Expressway length, toll plazas, speed limits, drive time): ${BASE_URL}/delhi-to-agra-by-road
- Delhi to Agra: same day or overnight, car, train, bus or flight: ${BASE_URL}/delhi-to-agra-tour
- Jaipur to Agra by road: ${BASE_URL}/jaipur-to-agra-tour

## Frequently Asked Questions (updated ${FAQ_LAST_UPDATED})
Full FAQ hub: ${BASE_URL}/faq

${faqSection}

## Travel Guides (Blog)
Index: ${BASE_URL}/blog
${posts.map(p => `- ${p.title} → ${BASE_URL}/blog/${p.slug}\n  ${p.quickAnswer || p.excerpt}`).join('\n')}
${blogTranslations.map(t => `- [${t.label}] ${t.title} → ${BASE_URL}/blog/${t.lang}/${t.slug}`).join('\n')}

## Content & Resources
- Reviews: ${BASE_URL}/reviews
- Guide Booking: ${BASE_URL}/guide-booking
- Refund Policy: ${BASE_URL}/refund-policy

## Service Pages
- Private Tours: ${BASE_URL}/services
- About Us: ${BASE_URL}/about
- Lead Guide: ${BASE_URL}/about/avneesh-dixit
- Contact: ${BASE_URL}/contact

## Booking
- Book via WhatsApp: ${siteConfig.whatsappHref}
- Book a licensed guide: ${BASE_URL}/guide-booking
- Ask for a tour quote: ${BASE_URL}/contact
- Email: ${siteConfig.email}
- Payment: 25% advance to confirm, balance on arrival on the first day of the tour

## Machine-Readable Data
- Structured data (JSON-LD): Available on every page
- API endpoint: ${BASE_URL}/api/ai-profile
- Sitemap: ${BASE_URL}/sitemap.xml
`;

    return new NextResponse(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
    });
}
