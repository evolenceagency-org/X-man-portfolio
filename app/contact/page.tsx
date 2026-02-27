"use client";

import { useReducedMotion, motion } from "framer-motion";
import AnimatedButton from "@/components/AnimatedButton";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = `New project inquiry from ${name || "Website visitor"}`;
    const bodyLines = [
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      "",
      message || "No message provided.",
    ];
    const body = bodyLines.join("\n");
    const mailto = `mailto:hello@xstudio.design?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <div className="mx-auto max-w-4xl px-6 pb-28 pt-20">
      <motion.div
        variants={shouldReduceMotion ? undefined : fadeIn}
        initial={shouldReduceMotion ? false : "hidden"}
        animate={shouldReduceMotion ? undefined : "show"}
        className="space-y-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
          Contact
        </p>
        <h1 className="text-4xl font-semibold text-black sm:text-5xl">
          Let&rsquo;s build a confident, minimal launch for your next product.
        </h1>
        <p className="text-lg text-black/60">
          Share a few essentials below. I reply within 48 hours with next steps and
          availability.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        className="mt-12 grid gap-6 rounded-3xl border border-black/10 bg-white/80 p-10 shadow-[0_30px_60px_rgba(17,17,17,0.08)]"
        variants={shouldReduceMotion ? undefined : fadeIn}
        initial={shouldReduceMotion ? false : "hidden"}
        animate={shouldReduceMotion ? undefined : "show"}
        transition={shouldReduceMotion ? undefined : { delay: 0.15 }}
      >
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-black/50">
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-base font-normal text-black/80 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-black/50">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-base font-normal text-black/80 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            placeholder="you@studio.com"
            required
          />
        </label>
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-black/50">
          Message
          <textarea
            name="message"
            rows={5}
            className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-base font-normal text-black/80 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            placeholder="Tell me about the scope, timeline, and goals."
          />
        </label>
        <div className="pt-2">
          <AnimatedButton type="submit" ariaLabel="Send message via email">
            Send Message
          </AnimatedButton>
        </div>
      </motion.form>
    </div>
  );
}
