"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";

export default function AboutPreview() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      ref={ref}
      className="overflow-hidden"
      style={{ background: "#ffffff" }}
      aria-labelledby="about-preview-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image — slides in from left */}
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative min-h-[420px] lg:min-h-[580px] overflow-hidden"
        >
          <Image
            src="/images/450343293_503829708821557_9206919396969953253_n.jpg"
            alt="TURFection crew member operating a mower on a residential property in Polk County"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
          />
          {/* Diagonal overlay on right edge */}
          <div
            className="absolute top-0 right-0 bottom-0 w-24 hidden lg:block"
            style={{
              background: "linear-gradient(to bottom-right, transparent, #fff)",
            }}
            aria-hidden="true"
          />
          {/* Stats bubble */}
          <div
            className="absolute bottom-8 right-8 bg-white rounded-xl p-5 shadow-2xl"
            style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}
          >
            <p
              className="font-display font-black text-5xl"
              style={{ color: "#f5b800", lineHeight: 1 }}
            >
              29+
            </p>
            <p className="font-body text-sm mt-1" style={{ color: "#1c1c1e" }}>
              Years of Excellence
            </p>
          </div>
        </motion.div>

        {/* Content — fades in from right */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col justify-center px-8 py-16 lg:px-16"
          style={{ background: "#f9f6ef" }}
        >
          <p
            className="font-heading text-sm mb-4"
            style={{ color: "#f5b800", letterSpacing: "0.12em" }}
          >
            OUR STORY
          </p>

          <h2
            id="about-preview-heading"
            className="font-display font-bold text-3xl md:text-4xl mb-5 leading-tight"
            style={{ color: "#1c1c1e" }}
          >
            A Family Built on the Foundation of Your Lawn.
          </h2>

          <p className="font-body text-base mb-4" style={{ color: "#555", lineHeight: 1.75 }}>
            Founded on October 31, 1996, TURFection Lawn Care Services began as a humble family
            operation in Fort Meade, Florida. Through nearly three decades of dedication,
            the Lott family has built one of Polk County&apos;s most trusted names in lawn care and
            landscaping — serving retirement communities, commercial properties, and residential
            clients who have become like family themselves.
          </p>

          <p className="font-body text-base mb-8" style={{ color: "#555", lineHeight: 1.75 }}>
            Incorporated in 2001 and licensed &amp; insured throughout our history, we bring
            professional-grade quality to every property we touch — no matter the size.
          </p>

          {/* Pull quote */}
          <blockquote
            className="relative pl-6 mb-8"
            style={{ borderLeft: "3px solid #f5b800" }}
          >
            <Quote
              size={18}
              className="absolute -top-1 -left-1"
              style={{ color: "#f5b800" }}
              aria-hidden="true"
            />
            <p
              className="font-quote text-lg leading-relaxed"
              style={{ color: "#1c1c1e" }}
            >
              &ldquo;People will forget what you said, people will forget what you did, but people
              will always remember how you made them feel.&rdquo;
            </p>
            <cite className="font-body text-sm mt-2 block not-italic" style={{ color: "#888" }}>
              — Dru K. Lott, CEO &amp; Founder
            </cite>
          </blockquote>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-heading text-base transition-all duration-200 group"
            style={{ color: "#f5b800", letterSpacing: "0.08em" }}
          >
            <span>Meet the Team</span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
