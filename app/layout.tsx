import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "X Portfolio",
    template: "%s — X Portfolio",
  },
  description: "High-end designer portfolio for digital products and modern brands.",
  applicationName: "X Portfolio",
  creator: "X Studio",
  keywords: [
    "Designer portfolio",
    "Digital product design",
    "Brand systems",
    "UI/UX",
    "Luxury web design",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "X Portfolio",
    description: "High-end designer portfolio for digital products and modern brands.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "X Portfolio",
    description: "High-end designer portfolio for digital products and modern brands.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} font-sans text-charcoal antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
