export type ReviewCategory = "laser" | "skin" | "lash" | "general";

export interface Review {
  author: string;
  categories: ReviewCategory[];
  text: string;
}

export const REVIEWS: Review[] = [
  {
    author: "Tayba I.",
    categories: ["lash", "skin"],
    text: "Always come here for facials and lash lifts, and always leave feeling a million dollars.",
  },
  {
    author: "Raghda T.",
    categories: ["laser", "skin"],
    text: "I went for my laser hair removal session and facial today .. amazing experience",
  },
  {
    author: "Sammy S.",
    categories: ["skin"],
    text: "Had micro needling done today by the lovely Adibah. Very professional and I will definitely be coming back.",
  },
  {
    author: "Emma I.",
    categories: ["general"],
    text: "Friendly service, really happy with the results and great price would recommend.",
  },
  {
    author: "Sumzy M.",
    categories: ["general"],
    text: "Definitely recommend her and her services, she's amazing!!",
  },
  {
    author: "Sidra B.",
    categories: ["skin"],
    text: "Very satisfied so far.",
  },
];
