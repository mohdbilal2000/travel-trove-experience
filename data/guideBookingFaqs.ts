import { guidePrices } from "@/data/guidePricing";
import { guideLanguagesAnd, onRequestLanguagesAnd } from "@/lib/guideLanguages";

/**
 * Visible FAQ on /guide-booking, also emitted there as FAQPage structured data.
 * Prices and languages are read from the data files, so an answer cannot drift from the form.
 */
export const guideBookingFaqs = [
    {
        question: "How much does a private tour guide cost in India?",
        answer: `With Guide India Tours, a licensed guide at one monument in Agra, Delhi or Jaipur starts at ${guidePrices.perMonument}. One guide for half a day starts at ${guidePrices.halfDay} and for a full day at ${guidePrices.fullDay}. A senior expert guide is ${guidePrices.seniorHalfDay} for half a day or ${guidePrices.seniorFullDay} for a full day. These are starting rates in US dollars, and we confirm the final price in writing before you book.`,
    },
    {
        question: "How do I book a tour guide in India before I arrive?",
        answer: "Choose your city, date, language and monuments in the form on this page. It opens WhatsApp with your request, and we reply there with availability and the final price. Nothing is charged on the page, and the booking is confirmed only after you approve the quote.",
    },
    {
        question: "Are the guides licensed?",
        answer: "Yes. We arrange government-approved licensed guides, and you are welcome to ask to see the guide's identity card when you meet. The official Taj Mahal website gives visitors the same advice: hire approved guides who show their identity cards.",
    },
    {
        question: "Which languages do the guides speak?",
        answer: `${guideLanguagesAnd}. ${onRequestLanguagesAnd} are arranged on request, so tell us your language when you send your dates.`,
    },
    {
        question: "Where can I book a guide?",
        answer: "Guide bookings on this page cover Agra, Delhi and Jaipur, the three cities of the Golden Triangle. For a longer route, the guide comes as part of a private tour with a car and driver, and we quote it for your dates.",
    },
    {
        question: "Does the price include a car, tickets or a hotel?",
        answer: "The Basic, Standard and Luxury prices are for the guide's service. A private air-conditioned car with a driver, monument tickets and hotels can be added, and the written quote lists what is and is not included.",
    },
    {
        question: "Can I book a guide for the Taj Mahal on a Friday?",
        answer: "No. The Taj Mahal is closed to visitors every Friday. Agra Fort, Fatehpur Sikri, Itimad-ud-Daulah and Mehtab Bagh stay open, so book those for a Friday and keep the Taj Mahal for another day.",
    },
    {
        question: "Can I book a guide at short notice?",
        answer: "Often, yes. We take guide bookings even one or two days before the date. Everything is as per availability, and nothing is confirmed until we confirm it to you in writing.",
    },
    {
        question: "Do I pay online?",
        answer: "No payment is taken on this page. You send your date, language and monuments, we confirm availability and the final price on WhatsApp, and we agree the payment with you from there.",
    },
];
