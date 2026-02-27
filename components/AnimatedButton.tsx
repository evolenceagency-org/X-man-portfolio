"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type AnimatedButtonProps = {
  children: ReactNode;
  href?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
};

export default function AnimatedButton({
  children,
  href,
  ariaLabel,
  type = "button",
}: AnimatedButtonProps) {
  const isExternal = href?.startsWith("http");
  const isMail = href?.startsWith("mailto:");
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {}
    : {
        whileHover: { scale: 1.03 },
        whileTap: { scale: 0.97 },
        transition: { type: "spring", stiffness: 500, damping: 28 },
      };

  const borderClasses = shouldReduceMotion
    ? "bg-black/15"
    : "bg-[linear-gradient(120deg,rgba(17,17,17,0.2),rgba(17,17,17,0.6),rgba(17,17,17,0.2))] bg-[length:200%_200%] animate-[border-shift_6s_ease_infinite]";

  const surfaceClasses =
    "relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-black shadow-sm transition-colors";

  const underline = (
    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black/60 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" />
  );

  const content = (
    <span className={surfaceClasses}>
      <span className="relative inline-flex items-center gap-2">
        <span className="relative">
          {children}
          {underline}
        </span>
      </span>
    </span>
  );

  const wrapperClasses = `group relative inline-flex items-center justify-center rounded-full p-[1px] ${borderClasses}`;
  const focusClasses =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

  if (href && (isExternal || isMail)) {
    return (
      <motion.a
        href={href}
        className={`${wrapperClasses} ${focusClasses}`}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        aria-label={ariaLabel}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={`inline-flex rounded-full ${focusClasses}`} aria-label={ariaLabel}>
        <motion.span className={wrapperClasses} {...motionProps}>
          {content}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      className={`${wrapperClasses} ${focusClasses}`}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
