import type { Metadata } from "next";
import { Playfair_Display, Bebas_Neue, DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TURFection Lawn Care | Polk County's Most Trusted Since 1996",
    template: "%s | TURFection Lawn Care",
  },
  description:
    "Family-owned, licensed & insured lawn care and landscaping company serving Fort Meade and all of Polk County, Florida since 1996. Request a free quote today.",
  keywords: [
    "lawn care Fort Meade FL",
    "landscaping Polk County",
    "sod installation Florida",
    "lawn maintenance Central Florida",
    "TURFection",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TURFection Lawn Care Services",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${bebas.variable} ${dmSans.variable} ${lora.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-gold focus:text-charcoal focus:rounded font-heading"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
