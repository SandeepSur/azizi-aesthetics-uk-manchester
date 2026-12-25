export const SITE = {
  name: "Azizi Aesthetics & Laser",
  legalName: "Azizi Aesthetics & Laser",
  tagline:
    "Private 1:1 skin, laser and lash home clinic in Manchester, run by Adibah.",
  phoneDisplay: "+44 7399 793055",
  phoneLocal: "07399 793055",
  phoneHref: "tel:+447399793055",
  whatsappHref: "https://wa.me/447399793055?text=CONSULTATION",
  getTreatmentWhatsappHref: (treatmentName: string) =>
    `https://wa.me/447399793055?text=${encodeURIComponent(
      `CONSULTATION - I'd like to ask about ${treatmentName}`
    )}`,
  showFullAddress: false as boolean,
  address: {
    areaLabel: "Private home clinic · Plymouth Grove, Manchester M13",
    areaStreet: "Plymouth Grove",
    areaPostcode: "M13",
    areaNote: "You'll get the full address when you book.",
    fullAddress: "166 Plymouth Grove, Manchester M13 0AF",
    fullStreet: "166 Plymouth Grove",
    fullPostcode: "M13 0AF",
    city: "Manchester",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=166+Plymouth+Grove,+Manchester+M13+0AF",
    areaMapsEmbedUrl:
      "https://www.google.com/maps?q=Plymouth+Grove,+Manchester+M13&output=embed",
    fullMapsEmbedUrl:
      "https://www.google.com/maps?q=166+Plymouth+Grove,+Manchester+M13+0AF&output=embed",
  },
  rating: {
    score: "5.0",
    count: "8",
    label: "5.0★ from 8 Google reviews",
    googleReviewsUrl: "",
  },
  nav: [
    { label: "Treatments", href: "/#treatments" },
    { label: "Your Time", href: "/#your-time" },
    { label: "The Clinic", href: "/#clinic" },
    { label: "About", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow: "Private 1:1 skin, laser and lash clinic · Manchester",
    h1Line1: "Looking after everyone but you?",
    h1Line2: "This time is yours.",
    sub: "One-to-one treatments in a calm, private home clinic. Early, late and weekend appointments, so you can fit it around real life.",
    primaryCta: "Book a consultation",
    secondaryCta: "See treatments",
    ratingNote: "5.0★ from 8 Google reviews",
  },
  movingStrip: [
    "Skin",
    "Laser",
    "Lashes",
    "Aesthetics",
    "1:1 appointments only",
    "No busy waiting areas",
    "5.0★ on Google",
  ],
  yourTime: {
    eyebrow: "Your Time",
    heading: "Your diary is full. Ours works around it.",
    choices: [
      {
        id: "morning",
        title: "Before the day starts",
        subtitle: "Early morning appointments",
        href: "https://wa.me/447399793055?text=CONSULTATION%20-%20I%27d%20like%20an%20early%20morning%20appointment",
      },
      {
        id: "night",
        title: "Once everyone's in bed",
        subtitle: "Late night appointments",
        href: "https://wa.me/447399793055?text=CONSULTATION%20-%20I%27d%20like%20a%20late%20night%20appointment",
      },
      {
        id: "weekend",
        title: "When the weekend comes",
        subtitle: "Weekend slots",
        href: "https://wa.me/447399793055?text=CONSULTATION%20-%20I%27d%20like%20a%20weekend%20appointment",
      },
    ],
    note: "Tell Adibah what suits you and she'll confirm what's free.",
    scriptLine:
      "Because self-care should fit your life, not the other way around.",
  },
  clinic: {
    eyebrow: "The Clinic",
    heading: "No hustle. No bustle. Just you.",
    points: [
      "1:1 appointments",
      "Private and discreet",
      "Personalised treatment plans",
      "No busy waiting areas",
    ],
    quote: "The place is so pretty, and I left feeling so lovely and refreshed.",
    quoteAuthor: "Sumzy M.",
  },
  about: {
    eyebrow: "About Adibah",
    heading: "One person. Your whole appointment.",
    text: "At Azizi, you're looked after by Adibah from hello to goodbye. She takes time to understand your skin, talks you through your options and plans treatment around you.",
    quote: "The aesthetician has very gentle hands and she's very honest",
    quoteAuthor: "Raghda T.",
    buttonText: "Book a consultation",
  },
  steps: [
    {
      number: "01",
      title: "Message",
      description: 'Send "CONSULTATION" on WhatsApp.',
    },
    {
      number: "02",
      title: "Talk",
      description: "Go through your skin, health and goals.",
    },
    {
      number: "03",
      title: "Treat",
      description: "Private, one-to-one, at a time that suits you.",
    },
    {
      number: "04",
      title: "Look after it",
      description: "Clear aftercare to follow at home.",
    },
  ],
  faqs: [
    {
      question: "How do I book?",
      answer: 'Message "CONSULTATION" on WhatsApp to 07399 793055.',
    },
    {
      question: "Will anyone else be there?",
      answer: "Appointments are one-to-one, with no busy waiting area.",
    },
    {
      question: "Can I come early or late?",
      answer:
        "Yes. Early morning, late night and weekend appointments are available. Message to check times.",
    },
    {
      question: "Which treatment do I need?",
      answer:
        "Start with a consultation. Adibah will talk through your skin and what may suit you.",
    },
    {
      question: "How much does it cost?",
      answer: "Message Adibah for current prices.",
    },
  ],
  finalCta: {
    scriptLine: "Your time. Your skin. Your space.",
    heading: "Go on. Put yourself first.",
    primaryCta: "Book a consultation",
    secondaryCta: "Call Adibah",
  },
  footer: {
    note: "Individual results vary.",
  },
} as const;
