export type TreatmentCategory = "laser" | "skin" | "lash";

export interface TreatmentFaqItem {
  question: string;
  answer: string;
}

export interface TreatmentItem {
  slug: string;
  shortTabName: string;
  name: string;
  category: TreatmentCategory;
  price: string;
  cardLine: string;
  about: string;
  image: string;
  alt: string;
  faqs: TreatmentFaqItem[];
}

export const BEFORE_YOU_BOOK: Record<TreatmentCategory, string> = {
  laser:
    "Have a patch test first. Tell Adibah about any medicines, pregnancy, skin conditions, epilepsy, tattoos or moles in the area, and recent sun, sunbeds or fake tan.",
  skin: "Tell Adibah about allergies (including fish), skin infections, cold sores, pregnancy, breastfeeding, medicines, a pacemaker, strong skincare such as retinol, and any recent peel or laser.",
  lash: "Have a patch test first. Tell Adibah about eye infections, recent eye surgery, allergies and sensitive eyes.",
};

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: "laser-hair-removal",
    shortTabName: "Laser Hair Removal",
    name: "Laser Hair Removal",
    category: "laser",
    price: "Message for prices",
    cardLine: "For hair you're tired of shaving",
    about:
      "Laser light heats the hair to slow its growth. It works over a course of sessions.",
    image: "laser-hair-removal.jpg",
    alt: "Laser Hair Removal at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "Is it permanent?",
        answer:
          "It's long-term reduction, not guaranteed permanent removal. You may need top-ups.",
      },
      {
        question: "Does it work on all hair?",
        answer: "White, grey and blonde hair doesn't usually respond.",
      },
      {
        question: "Is it suitable for my skin tone?",
        answer:
          "It depends on your skin and the laser used. Adibah will check this and do a patch test first.",
      },
      {
        question: "Can I shave or wax before?",
        answer:
          "Shaving is usually fine. Don't wax or pluck, because the hair root needs to be there.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness and stinging are common. Blisters, scars and lighter or darker patches of skin are less common.",
      },
    ],
  },
  {
    slug: "hydrafacial",
    shortTabName: "Hydrafacial",
    name: "Hydrafacial",
    category: "skin",
    price: "Message for prices",
    cardLine: "Deep cleanse, hydrate and glow",
    about:
      "A facial that cleanses, exfoliates and hydrates the skin in one appointment.",
    image: "hydrafacial.jpg",
    alt: "Hydrafacial at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "Is it good for dull skin?",
        answer:
          "It's designed to leave skin feeling clean, fresh and hydrated.",
      },
      {
        question: "Will my skin be red?",
        answer: "Some people have mild redness for a short time.",
      },
    ],
  },
  {
    slug: "microneedling",
    shortTabName: "Microneedling",
    name: "Microneedling",
    category: "skin",
    price: "Message for prices",
    cardLine: "For smoother, clearer-looking skin",
    about:
      "Very fine needles make tiny marks in the skin, which starts its natural repair process.",
    image: "microneedling.jpg",
    alt: "Microneedling at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "What is the recovery like?",
        answer:
          "Redness, tightness, soreness and peeling are common for a few days.",
      },
      {
        question: "What are the risks?",
        answer:
          "Infection and lighter or darker patches of skin are less common.",
      },
      {
        question: "Who shouldn't have it?",
        answer:
          "It isn't suitable during pregnancy, with a skin infection or cold sores, or if you get keloid scars.",
      },
    ],
  },
  {
    slug: "poly-needling",
    shortTabName: "Poly-Needling",
    name: "Poly-Needling",
    category: "skin",
    price: "Message for prices",
    cardLine: "Targeted skin rejuvenation",
    about:
      "A needling treatment focused on the areas you'd like to work on.",
    image: "poly-needling.jpg",
    alt: "Poly-Needling at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "What is used in the treatment?",
        answer:
          "Adibah will explain the exact product and why it may suit you at your consultation.",
      },
      {
        question: "How is it different from microneedling?",
        answer: "Ask Adibah to compare the two for your skin.",
      },
    ],
  },
  {
    slug: "skin-boosters",
    shortTabName: "Skin Boosters",
    name: "Skin Boosters",
    category: "skin",
    price: "Message for prices",
    cardLine: "Deep hydration and skin quality",
    about:
      "Small injections under the skin that aim to improve hydration. For over 18s only.",
    image: "skin-boosters.jpg",
    alt: "Skin Boosters at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "Is it the same as filler?",
        answer: "No. The aim is hydration, not adding volume.",
      },
      {
        question: "What are the side effects?",
        answer:
          "Redness, swelling, bruising and tenderness are common. Infection and allergic reactions are less common.",
      },
    ],
  },
  {
    slug: "lash-lift",
    shortTabName: "Lash Lift",
    name: "Lash Lift",
    category: "lash",
    price: "Message for prices",
    cardLine: "Beautiful, low-maintenance lashes",
    about:
      "Your own lashes are lifted and curled from the root. No extensions.",
    image: "lash-lift.jpg",
    alt: "Lash Lift at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "How long does it last?",
        answer: "Usually around 6 to 8 weeks, depending on your lashes.",
      },
      {
        question: "Do I need a patch test?",
        answer: "Yes. Ask for one before your appointment.",
      },
    ],
  },
  {
    slug: "advanced-facials",
    shortTabName: "Advanced Facials",
    name: "Advanced Facials",
    category: "skin",
    price: "Message for prices",
    cardLine: "Steam, high frequency and more",
    about:
      "A facial planned around your skin, which can include steam and high frequency.",
    image: "advanced-facials.jpg",
    alt: "Advanced Facials at Azizi Aesthetics & Laser in Manchester",
    faqs: [
      {
        question: "What is high frequency?",
        answer:
          "A gentle electrical current passed over the skin with a glass tool.",
      },
      {
        question: "Can it be changed for my skin?",
        answer: "Yes. Adibah will plan the steps with you.",
      },
    ],
  },
];
