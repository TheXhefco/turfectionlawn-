"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  headline?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function CTABanner({
  headline = "Your Lawn Deserves the Best.",
  subtext = "Join hundreds of satisfied homeowners and communities across Polk County.",
  ctaLabel = "GET YOUR FREE QUOTE TODAY",
  ctaHref = "/contact",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#f5b800" }}
      aria-labelledby="cta-heading"
    >
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0"
        style={{ background: "#f5b800", transformOrigin: "left center" }}
        aria-hidden="true"
      />

      {/* Decorative diagonal */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10"
        style={{
          background: "linear-gradient(135deg, transparent 50%, #1a4a0f 50%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative z-10 py-20 md:py-24 text-center">
        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4"
          style={{ color: "#1a4a0f" }}
        >
          {headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-body text-lg max-w-2xl mx-auto mb-8"
          style={{ color: "#1c1c1e" }}
        >
          {subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link href={ctaHref} className="btn btn-dark">
            <span>{ctaLabel}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
