"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: EASE },
  }),
};

export default function HeroSection() {
  const scrollToServices = () => {
    document.getElementById("services-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100svh" }}
      aria-label="Hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/449385172_498222549382273_2282315845167281421_n.jpg"
          alt="Lush green Florida lawn surrounding a beautifully maintained home in Polk County"
          fill
          priority
          className="object-cover object-center scale-105"
          style={{ transition: "transform 8s ease-out" }}
          sizes="100vw"
        />
        {/* Dark overlay — gradient from bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(13,43,5,0.45) 0%, rgba(13,43,5,0.65) 60%, rgba(13,43,5,0.85) 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Diagonal accent line (bottom) */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: 80, overflow: "hidden" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
          <polygon points="0,80 1440,80 1440,40 0,80" fill="rgba(245,184,0,0.15)" />
          <polygon points="0,80 1440,80 1440,60" fill="#fff" />
        </svg>
      </div>

      {/* Content */}
      <div className="container-site relative z-10 flex flex-col justify-center" style={{ minHeight: "100svh", paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="mb-5"
          >
            <span
              className="font-heading text-sm md:text-base px-4 py-1.5 rounded-full border inline-block"
              style={{
                color: "#f5b800",
                borderColor: "rgba(245,184,0,0.4)",
                background: "rgba(245,184,0,0.08)",
                letterSpacing: "0.12em",
              }}
            >
              FORT MEADE · POLK COUNTY · SINCE 1996
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            custom={0.15}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="font-display font-black text-white mb-6"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: 1.1 }}
          >
            Central Florida&apos;s{" "}
            <span style={{ color: "#f5b800" }}>Most Trusted</span>{" "}
            Lawn Care.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={0.3}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="font-body text-lg md:text-xl mb-8 max-w-xl"
            style={{ color: "rgba(249,246,239,0.85)", lineHeight: 1.65 }}
          >
            Family-owned, licensed &amp; insured — serving residential and commercial clients for{" "}
            <strong className="text-white">nearly 30 years.</strong>
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={0.45}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/contact" className="btn btn-primary">
              <span>Request a Free Quote</span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
            <button onClick={scrollToServices} className="btn btn-outline-white">
              <span>View Our Services</span>
              <ArrowDown size={18} aria-hidden="true" />
            </button>
          </motion.div>

          {/* Trust mini-row */}
          <motion.div
            custom={0.6}
            initial="hidden"
            animate="show"
            variants={FADE_UP}
            className="flex flex-wrap gap-6 mt-10"
          >
            {[
              "Licensed & Insured",
              "Family-Owned Since 1996",
              "Residential + Commercial",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#f5b800" }}
                  aria-hidden="true"
                />
                <span className="font-body text-sm" style={{ color: "rgba(249,246,239,0.75)" }}>
                  {t}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        aria-label="Scroll down"
      >
        <ArrowDown size={20} style={{ color: "#f5b800" }} aria-hidden="true" />
      </motion.button>
    </section>
  );
}
