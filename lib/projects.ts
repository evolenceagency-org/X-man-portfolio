import type { StaticImageData } from "next/image";

import aiSaasColor from "../public2/original color/AI-SaaS-Dashboard.jpeg";
import aiSaasBw from "../public2/desaturated (B&W)Hover Version/AI-SaaS-Dashboard.jpeg";
import brandingColor from "../public2/original color/Branding-Product.jpeg";
import brandingBw from "../public2/desaturated (B&W)Hover Version/Branding-Product.jpeg";
import creativeColor from "../public2/original color/Creative-Agency-Website.jpeg";
import creativeBw from "../public2/desaturated (B&W)Hover Version/Creative-Agency-Website.jpeg";
import luxuryColor from "../public2/original color/Luxury-Fashion-Website.jpeg";
import luxuryBw from "../public2/desaturated (B&W)Hover Version/Luxury-Fashion-Website.jpeg";

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  discipline: string;
  year: string;
  tools: string[];
  description: string;
  colorImage: StaticImageData;
  bwImage: StaticImageData;
};

export const projects: Project[] = [
  {
    id: "ai-saas",
    slug: "ai-saas-dashboard",
    title: "AI SaaS Dashboard",
    subtitle: "Data-rich product interface for founders.",
    discipline: "Product UI",
    year: "2025",
    tools: ["Figma", "Framer", "Notion"],
    description:
      "A modular dashboard system designed to balance complex data with calm visual hierarchy. The experience pairs precise grid logic with subtle motion to keep product teams aligned during launch cycles.",
    colorImage: aiSaasColor,
    bwImage: aiSaasBw,
  },
  {
    id: "branding-product",
    slug: "branding-product",
    title: "Branding Product System",
    subtitle: "End-to-end visual system for launch.",
    discipline: "Brand + Identity",
    year: "2024",
    tools: ["Figma", "Illustrator", "After Effects"],
    description:
      "A refined brand system anchored in confident typography and restrained palette. The system scales from identity to product UI, ensuring every touchpoint feels cohesive and premium.",
    colorImage: brandingColor,
    bwImage: brandingBw,
  },
  {
    id: "creative-agency",
    slug: "creative-agency-website",
    title: "Creative Agency Website",
    subtitle: "Motion-forward marketing experience.",
    discipline: "Web + Motion",
    year: "2025",
    tools: ["Framer", "Webflow", "Cinema 4D"],
    description:
      "An editorial web experience for a boutique agency, pairing bold imagery with crisp micro-interactions. The layout prioritizes narrative pacing while keeping conversion paths minimal.",
    colorImage: creativeColor,
    bwImage: creativeBw,
  },
  {
    id: "luxury-fashion",
    slug: "luxury-fashion-website",
    title: "Luxury Fashion Editorial",
    subtitle: "Immersive storytelling for ecom.",
    discipline: "Digital Experience",
    year: "2024",
    tools: ["Figma", "Photoshop", "Lightroom"],
    description:
      "A digital lookbook built to feel tactile and cinematic. The experience layers rich photography with generous white space to spotlight product craftsmanship and material detail.",
    colorImage: luxuryColor,
    bwImage: luxuryBw,
  },
];
