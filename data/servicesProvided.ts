/**
 * "Services Provided" is the company's standard service copy. It appears word for word on
 * every quotation (see the quotation framework in CLAUDE.md) and on the /services page.
 *
 * Do not reword, shorten or re-order the ten items: the owner supplied this text.
 */
export const servicesProvided = {
  title: "Services Provided",
  subtitle: "Quality · Comfort · Safety · Personal Care",
  intro:
    "With Guide India Tours, your journey is more than sightseeing. We take care of the details so you can relax, explore and enjoy India with complete peace of mind.",
  items: [
    {
      title: "Government-Approved Professional Tourist Guide",
      text: "Experienced, knowledgeable and dedicated to making every monument meaningful, interesting and enjoyable.",
    },
    {
      title: "Private Sanitized AC Transportation",
      text: "Clean, comfortable and well-maintained private vehicle with a professional and courteous chauffeur.",
    },
    {
      title: "Personal Assistance Throughout Your Journey",
      text: "From arrival to departure, our team is available to assist you with travel arrangements and practical needs.",
    },
    {
      title: "Smooth & Convenient Sightseeing",
      text: "Assistance with monument visits and skip-the-line options wherever officially available.",
    },
    {
      title: "Complimentary Drinking Water",
      text: "Fresh bottled drinking water provided during sightseeing and travel.",
    },
    {
      title: "Shoe Covers & Battery Shuttle Assistance",
      text: "Provided where applicable for added comfort and convenience at selected monuments.",
    },
    {
      title: "Photography Assistance",
      text: "We help you discover beautiful viewpoints and memorable photo locations and are happy to assist with taking your photographs.",
    },
    {
      title: "Authentic Local Experiences",
      text: "Discover India's history, culture, local art, traditional handicrafts and live demonstrations where included in your itinerary.",
    },
    {
      title: "Flexible & Personalized Service",
      text: "We respect your interests, preferred pace and comfort, adapting the experience whenever practical.",
    },
    {
      title: "Clear & Transparent Service",
      text: "Straightforward pricing with no hidden charges and no unnecessary stops.",
    },
  ],
  closing: {
    title: "Your Comfort Is Our Priority",
    subtitle:
      "Professional Service · Local Knowledge · Personal Attention · Genuine Hospitality · Peace of Mind",
  },
} as const;

/**
 * Questions answered on /services. Every answer restates something in marketing/facts.md or in
 * the data files (vehicle sizes: data/plannerOptions.ts; languages: lib/siteConfig.ts).
 */
export const servicesFaqs = [
  {
    question: "Is the tour guide licensed?",
    answer:
      "Yes. Sightseeing on our private tours is led by a government-approved licensed tourist guide.",
  },
  {
    question: "What vehicle will we travel in?",
    answer:
      "A private air-conditioned vehicle with a professional driver, chosen for the size of your group: a sedan for up to 3 guests, an SUV for up to 5, a Tempo Traveller van for 6 to 12 and a coach for 13 or more.",
  },
  {
    question: "Which languages do your guides speak?",
    answer:
      "English, Hindi, French, German, Spanish, Italian and Russian. Japanese, Chinese, Portuguese, Korean and Malay can be arranged on request.",
  },
  {
    question: "Are monument tickets and hotels included?",
    answer:
      "That depends on the plan. Every plan page lists what is included and what is not, and your written quote does the same, so you can see it before you pay anything.",
  },
  {
    question: "How do I pay?",
    answer:
      "A 25% advance confirms the booking and the balance is paid on arrival, on the first day of the tour. Your quote is written in your own currency.",
  },
  {
    question: "Can I book at short notice?",
    answer:
      "Yes. We take guide and transport bookings, and can arrange hotels, even one or two days before the start date. It is as per availability and nothing is confirmed until it is agreed in writing; in practice we usually have what guests need.",
  },
  {
    question: "Can I book only a guide, without a car or hotels?",
    answer:
      "Yes. A government-licensed guide can be booked by the day in Agra, Delhi or Jaipur from the guide booking page.",
  },
];
