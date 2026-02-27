import type { StaticImageData } from "next/image";

import review01 from "../public2/reviews/review-01.jpeg";
import review02 from "../public2/reviews/review-02.jpeg";
import review03 from "../public2/reviews/review-03.jpeg";
import review04 from "../public2/reviews/review-04.jpeg";
import review05 from "../public2/reviews/review-05.jpeg";

export type Review = {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: StaticImageData;
};

export const reviews: Review[] = [
  {
    id: "review-01",
    name: "Avery Lane",
    role: "Founder, Arcway",
    quote: "Meticulous design sense with an editor’s eye.",
    image: review01,
  },
  {
    id: "review-02",
    name: "Noah Reyes",
    role: "Creative Director, Sable",
    quote: "The cleanest visual system we’ve shipped to date.",
    image: review02,
  },
  {
    id: "review-03",
    name: "Isla Chen",
    role: "Product Lead, Lumen",
    quote: "Our launch felt refined, calm, and confident.",
    image: review03,
  },
  {
    id: "review-04",
    name: "Maya Patel",
    role: "Brand Strategist, Northwind",
    quote: "A rare blend of restraint and high-impact detail.",
    image: review04,
  },
  {
    id: "review-05",
    name: "Luca Marin",
    role: "CEO, Atelier Labs",
    quote: "Every frame feels intentional and premium.",
    image: review05,
  },
];
