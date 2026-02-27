"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { reviews } from "@/lib/reviews";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ReviewsPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
          Reviews
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-black sm:text-5xl">
          Client Reviews
        </h1>
      </div>

      <motion.div
        className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        variants={shouldReduceMotion ? undefined : container}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "show"}
        viewport={{ once: true, amount: 0.2 }}
      >
        {reviews.map((review) => (
          <motion.article
            key={review.id}
            className="group text-center"
            variants={shouldReduceMotion ? undefined : item}
          >
            <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border border-black/10 bg-white shadow-[0_12px_30px_rgba(17,17,17,0.06)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_rgba(17,17,17,0.14)] motion-reduce:transition-none motion-reduce:transform-none">
              <Image
                src={review.image}
                alt={`${review.name} portrait`}
                fill
                className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:transform-none"
                sizes="(min-width: 1280px) 160px, (min-width: 1024px) 140px, 160px"
              />
            </div>
            <h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.28em] text-black/70">
              {review.name}
            </h3>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-black/40">
              {review.role}
            </p>
            <p className="mt-4 text-sm text-black/60">{review.quote}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
