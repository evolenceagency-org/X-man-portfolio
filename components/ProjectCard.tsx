"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  discipline: string;
  year: string;
  slug: string;
  colorImage: StaticImageData;
  bwImage: StaticImageData;
};

export default function ProjectCard({
  title,
  subtitle,
  discipline,
  year,
  slug,
  colorImage,
  bwImage,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="group"
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
    >
      <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_14px_45px_rgba(17,17,17,0.08)] transition-shadow duration-500 group-hover:shadow-[0_28px_70px_rgba(17,17,17,0.16)] motion-reduce:transition-none">
        <div className="absolute inset-0 scale-100 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none">
          <Image
            src={bwImage}
            alt={title}
            fill
            className="object-cover opacity-100 transition-opacity duration-700 group-hover:opacity-0 motion-reduce:transition-none"
            sizes="(min-width: 1024px) 48vw, 100vw"
            priority={false}
          />
          <Image
            src={colorImage}
            alt={title}
            fill
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
            sizes="(min-width: 1024px) 48vw, 100vw"
            priority={false}
          />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-black/50">
        <span>{discipline}</span>
        <span>{year}</span>
      </div>
      <h3 className="mt-2 text-2xl font-semibold text-black">{title}</h3>
      <p className="mt-2 text-base text-black/55">{subtitle}</p>
      <div className="mt-6">
        <AnimatedButton href={`/portfolio/${slug}`}>View Case</AnimatedButton>
      </div>
    </motion.article>
  );
}
