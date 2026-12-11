export interface ReviewData {
    id: number;
    name: string;
    location: string;
    rating: number;
    tourType: string;
    date: string;
    reviewText: string;
    platform: string;
    verified: boolean;
    avatar?: string;
}

// Select reviews most relevant to a given tour, padded with top-rated reviews
// so every plan page has at least a few Review entries for schema + display.
export const getReviewsForTour = (
    title: string,
    destinations: string[] = [],
    limit = 5,
    /** true: only reviews whose tour type matches (use for structured data). */
    matchedOnly = false
): ReviewData[] => {
    const haystack = `${title} ${destinations.join(' ')}`.toLowerCase();
    const keywords = haystack.split(/[^a-z]+/).filter((w) => w.length > 3);

    const relevant = reviews.filter((r) => {
        const tt = r.tourType.toLowerCase();
        return keywords.some((k) => tt.includes(k));
    });

    const topRated = [...reviews]
        .filter((r) => r.rating >= 5)
        .sort((a, b) => +new Date(b.date) - +new Date(a.date));

    const seen = new Set<number>();
    const result: ReviewData[] = [];
    for (const r of matchedOnly ? relevant : [...relevant, ...topRated]) {
        if (seen.has(r.id)) continue;
        seen.add(r.id);
        result.push(r);
        if (result.length >= limit) break;
    }
    return result;
};

export const reviews: ReviewData[] = [
    {
        id: 1,
        name: "Sarah Mitchell",
        location: "London, UK",
        rating: 5,
        tourType: "Golden Triangle 5-Day",
        date: "2025-01-12",
        reviewText: "An absolutely flawless experience from start to finish. Our guide Raj was incredibly knowledgeable about Mughal history and made the Taj Mahal visit feel truly special. The private car and 5-star hotels exceeded all expectations.",
        platform: "Google",
        verified: true,
        avatar: "S",
    },
    {
        id: 2,
        name: "James Thornton",
        location: "Sydney, Australia",
        rating: 5,
        tourType: "Same Day Agra Tour",
        date: "2024-11-28",
        reviewText: "Booked the same-day Agra trip from Delhi and it was worth every penny. Our driver was punctual and professional, and seeing the Taj Mahal at sunrise was a bucket-list moment. Highly recommend this tour company.",
        platform: "TripAdvisor",
        verified: true,
        avatar: "J",
    },
    {
        id: 3,
        name: "Marie Dupont",
        location: "Paris, France",
        rating: 5,
        tourType: "Golden Triangle 4-Day",
        date: "2025-02-05",
        reviewText: "We travelled as a family of four and Guide India Tours handled everything beautifully. The itinerary was well-paced with enough free time to explore on our own. Jaipur's Amber Fort was the highlight for our children.",
        platform: "Google",
        verified: true,
        avatar: "M",
    },
    {
        id: 4,
        name: "Michael Chen",
        location: "Toronto, Canada",
        rating: 4,
        tourType: "Delhi City Tour",
        date: "2024-09-17",
        reviewText: "Our guide showed us both Old and New Delhi in a single day, covering everything from Jama Masjid to India Gate. The street food tasting in Chandni Chowk was an unexpected delight. Great value for money.",
        platform: "Trustpilot",
        verified: true,
        avatar: "M",
    },
    {
        id: 5,
        name: "Hans Weber",
        location: "Munich, Germany",
        rating: 5,
        tourType: "Golden Triangle 6-Day",
        date: "2024-12-20",
        reviewText: "Perfecte Organisation und ein unvergessliches Erlebnis! The team arranged everything seamlessly, from airport pickup to hotel check-ins. The luxury vehicle was spotless and our chauffeur was both safe and friendly.",
        platform: "Google",
        verified: true,
        avatar: "H",
    },
    {
        id: 6,
        name: "Emily Rodriguez",
        location: "New York, USA",
        rating: 5,
        tourType: "Same Day Agra Tour",
        date: "2025-01-30",
        reviewText: "I was nervous about doing a day trip to Agra but the team made it so easy. The Expressway drive was comfortable and our guide explained every detail of the Taj Mahal's architecture. We even had time to visit Agra Fort.",
        platform: "TripAdvisor",
        verified: true,
        avatar: "E",
    },
    {
        id: 7,
        name: "Yuki Tanaka",
        location: "Tokyo, Japan",
        rating: 5,
        tourType: "Golden Triangle 5-Day",
        date: "2024-10-08",
        reviewText: "This was my first visit to India and I could not have asked for a better introduction. Every monument was breathtaking and our guide spoke excellent English. The sunset view at Hawa Mahal in Jaipur was magical.",
        platform: "Google",
        verified: true,
        avatar: "Y",
    },
    {
        id: 8,
        name: "David Williams",
        location: "Manchester, UK",
        rating: 4,
        tourType: "Jaipur City Tour",
        date: "2024-08-14",
        reviewText: "Spent a full day exploring the Pink City with a fantastic local guide. The Amber Fort elephant ride alternative by jeep was thrilling, and the textile market visit was a bonus. Only wish we had more time at City Palace.",
        platform: "Trustpilot",
        verified: true,
        avatar: "D",
    },
    {
        id: 9,
        name: "Olivia Baker",
        location: "Melbourne, Australia",
        rating: 5,
        tourType: "Golden Triangle 4-Day",
        date: "2025-02-18",
        reviewText: "Traveling solo as a woman, safety was my top priority. Guide India Tours provided a female-friendly experience with a professional guide and driver who were respectful and attentive throughout. Felt completely at ease the entire trip.",
        platform: "Google",
        verified: true,
        avatar: "O",
    },
    {
        id: 10,
        name: "Pierre Lefebvre",
        location: "Lyon, France",
        rating: 5,
        tourType: "Same Day Agra Tour",
        date: "2024-11-03",
        reviewText: "Le Taj Mahal est encore plus impressionnant en personne! Our guide shared stories and historical context that you simply cannot get from a guidebook. The lunch at a local restaurant was authentically delicious.",
        platform: "TripAdvisor",
        verified: true,
        avatar: "P",
    },
    {
        id: 11,
        name: "Robert Anderson",
        location: "Chicago, USA",
        rating: 5,
        tourType: "Golden Triangle 6-Day",
        date: "2024-12-05",
        reviewText: "My wife and I celebrated our anniversary with this tour and it was the perfect choice. The heritage hotels were stunning, the food was incredible, and every day brought a new adventure. We are already planning our return trip.",
        platform: "Google",
        verified: true,
        avatar: "R",
    },
    {
        id: 12,
        name: "Anna Schmidt",
        location: "Berlin, Germany",
        rating: 4,
        tourType: "Delhi City Tour",
        date: "2025-01-22",
        reviewText: "A comprehensive tour of Delhi that covered all the major landmarks efficiently. Humayun's Tomb and the Lotus Temple were particular standouts. Our guide was patient with all our photography stops and very accommodating.",
        platform: "Trustpilot",
        verified: true,
        avatar: "A",
    },
    {
        id: 13,
        name: "Liam O'Connor",
        location: "Dublin, Ireland",
        rating: 5,
        tourType: "Golden Triangle 5-Day",
        date: "2024-10-25",
        reviewText: "Absolutely brilliant from day one. The seamless transitions between Delhi, Agra, and Jaipur made the whole trip feel effortless. Our guide was passionate about Indian culture and his enthusiasm was infectious.",
        platform: "Google",
        verified: true,
        avatar: "L",
    },
    {
        id: 14,
        name: "Sofia Rossi",
        location: "Rome, Italy",
        rating: 5,
        tourType: "Jaipur City Tour",
        date: "2024-07-19",
        reviewText: "Jaipur stole my heart! From the grandeur of Amber Fort to the vibrant bazaars, every moment was a feast for the senses. Our guide knew all the best spots for photos and helped us bargain at the local markets.",
        platform: "TripAdvisor",
        verified: true,
        avatar: "S",
    },
    {
        id: 15,
        name: "Thomas Brown",
        location: "Vancouver, Canada",
        rating: 5,
        tourType: "Golden Triangle 4-Day",
        date: "2025-02-28",
        reviewText: "We had limited time in India but this four-day tour packed in an incredible amount. The early morning Taj Mahal visit was uncrowded and serene. Guide India Tours truly understands how to maximize every moment of your holiday.",
        platform: "Google",
        verified: true,
        avatar: "T",
    },
    {
        id: 16,
        name: "Chloe Martin",
        location: "Auckland, New Zealand",
        rating: 5,
        tourType: "Same Day Agra Tour",
        date: "2024-09-30",
        reviewText: "A perfectly organised day trip that felt unhurried despite the long drive. Our guide was a certified Taj Mahal specialist who shared fascinating stories about Shah Jahan and Mumtaz. The packed breakfast in the car was a thoughtful touch.",
        platform: "Google",
        verified: true,
        avatar: "C",
    },
    {
        id: 17,
        name: "Kenji Nakamura",
        location: "Osaka, Japan",
        rating: 4,
        tourType: "Golden Triangle 5-Day",
        date: "2024-08-22",
        reviewText: "Well-structured tour with excellent hotel selections in each city. The guide adapted the pace to our preferences and even arranged a private cooking class in Jaipur. Communication before the trip via WhatsApp was prompt and helpful.",
        platform: "TripAdvisor",
        verified: true,
        avatar: "K",
    },
    {
        id: 18,
        name: "Isabella Martinez",
        location: "Madrid, Spain",
        rating: 5,
        tourType: "Golden Triangle 6-Day",
        date: "2024-11-15",
        reviewText: "India had been on our wishlist for years and Guide India Tours made the dream a reality. The attention to detail was remarkable, from perfectly timed monument visits to avoiding crowds. Every day felt like a private VIP experience.",
        platform: "Google",
        verified: true,
        avatar: "I",
    },
];
