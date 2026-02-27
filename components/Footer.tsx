import Link from "next/link";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Behance", href: "https://www.behance.net" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-6 text-center text-xs font-medium uppercase tracking-[0.3em] text-black/50">
        <p>© 2026 Your Name. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-semibold tracking-[0.25em] text-black/60">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-black"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
