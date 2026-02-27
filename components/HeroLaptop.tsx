"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import AnimatedButton from "./AnimatedButton";
import heroPerson from "../public2/hero-person.png";

const marqueeText = "DESIGN • DIGITAL • BRAND • STRATEGY •";

export default function HeroLaptop() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const target = useRef({ x: 0.5, y: 0.5 });
  const current = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number | null>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [5, -5]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const node = sectionRef.current;
    if (!node) return;

    const update = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      node.style.setProperty("--cursor-x", `${current.current.x * 100}%`);
      node.style.setProperty("--cursor-y", `${current.current.y * 100}%`);
      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(event) => {
        if (shouldReduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        target.current = { x, y };
        tiltX.set(x - 0.5);
        tiltY.set(y - 0.5);
      }}
      onMouseLeave={() => {
        target.current = { x: 0.5, y: 0.5 };
        tiltX.set(0);
        tiltY.set(0);
      }}
      className="relative min-h-screen overflow-hidden"
      style={
        {
          "--cursor-x": "50%",
          "--cursor-y": "50%",
        } as React.CSSProperties
      }
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#f3f3f3]" />
        <div className="absolute inset-0 opacity-[0.15] blur-[220px]">
          <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--cursor-x)_var(--cursor-y),rgba(17,17,17,0.18),transparent_60%)]" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="marquee flex items-center gap-16 whitespace-nowrap text-[10vw] font-semibold uppercase tracking-[0.25em] text-black/10">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
              Premium portfolio
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl lg:text-6xl">
              Designing refined digital identities for modern founders.
            </h1>
            <p className="text-lg text-black/60">
              A minimalist studio practice focused on premium product launches,
              editorial design systems, and visual narratives.
            </p>
            <div className="flex flex-wrap gap-4">
              <AnimatedButton href="/portfolio">View Work</AnimatedButton>
              <AnimatedButton href="/contact">Start a Project</AnimatedButton>
            </div>
          </div>

          <div className="hidden h-64 w-px bg-black/10 lg:block" />

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -bottom-6 h-32 w-72 rounded-full bg-black/20 blur-[120px] opacity-20" />
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative"
            >
              <motion.div
                animate={
                  shouldReduceMotion ? undefined : { y: [-10, 10, -10] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 7, ease: "easeInOut", repeat: Infinity }
                }
                className="relative h-[420px] w-[320px] sm:h-[520px] sm:w-[380px] lg:h-[560px] lg:w-[420px]"
              >
                <Image
                  src={heroPerson}
                  alt="Hero portrait"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 380px, 320px"
                  priority
                />
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { x: ["-20%", "20%", "-20%"] }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 20, ease: "easeInOut", repeat: Infinity }
                  }
                  style={{
                    background:
                      "linear-gradient(110deg, transparent, rgba(255,255,255,0.06), transparent)",
                  }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
}
