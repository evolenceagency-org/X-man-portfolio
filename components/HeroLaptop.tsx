"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import AnimatedButton from "./AnimatedButton";
import { projects } from "@/lib/projects";
import abstractBackground from "../public2/ABSTRACT-BACKGROUND.jpeg";
import heroPortrait from "../public2/HERO-PORTRAIT.jpeg";

export default function HeroLaptop() {
  const shouldReduceMotion = useReducedMotion();
  const slides = projects.map((project) => ({
    id: project.id,
    title: project.title,
    image: project.colorImage,
  }));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slideTransition = useMemo(
    () =>
      shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    [shouldReduceMotion],
  );

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 26,
  });

  useEffect(() => {
    if (isHovered || shouldReduceMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length, shouldReduceMotion]);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={abstractBackground}
          alt="Abstract background"
          fill
          className="object-cover opacity-30"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-[#f3f3f3]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-20 text-center">
        <motion.div
          className="relative w-full max-w-5xl"
          animate={
            shouldReduceMotion || isHovered ? { y: 0 } : { y: [-6, 6, -6] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <motion.div
            className="relative mx-auto"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onPointerMove={(event) => {
              if (shouldReduceMotion) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width - 0.5;
              const y = (event.clientY - rect.top) / rect.height - 0.5;
              tiltX.set(x);
              tiltY.set(y);
            }}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => {
              setIsHovered(false);
              tiltX.set(0);
              tiltY.set(0);
            }}
          >
            <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[32px] border border-black/10 bg-white shadow-[0_40px_120px_rgba(17,17,17,0.18)]">
              <div className="absolute inset-3 overflow-hidden rounded-[24px] bg-black/95">
                <div className="absolute left-1/2 top-3 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/10" />
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={slides[activeIndex].id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={slideTransition}
                  >
                    <Image
                      src={slides[activeIndex].image}
                      alt={slides[activeIndex].title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 900px, (min-width: 1024px) 80vw, 95vw"
                      priority={activeIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" />
              </div>
            </div>
            <div className="mx-auto -mt-3 h-6 w-[70%] rounded-b-[28px] border border-black/10 bg-gradient-to-b from-white to-[#e7e7e7] shadow-[0_20px_50px_rgba(17,17,17,0.12)]" />
          </motion.div>

          <div className="pointer-events-none absolute -right-6 -top-8 hidden items-center gap-3 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-black/60 shadow-[0_16px_40px_rgba(17,17,17,0.12)] md:flex">
            <Image
              src={heroPortrait}
              alt="Designer portrait"
              width={36}
              height={36}
              className="rounded-full object-cover"
              priority
            />
            Designer
          </div>
        </motion.div>

        <motion.div
          className="mt-12 max-w-3xl"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
          }
        >
          <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl lg:text-6xl">
            Designer Portfolio
          </h1>
          <p className="mt-4 text-lg text-black/60">
            Image-forward product narratives and refined digital launches for modern
            brands.
          </p>
          <div className="mt-8 flex justify-center">
            <AnimatedButton href="/portfolio">View Work</AnimatedButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
