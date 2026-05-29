"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Quote } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import { REVIEWS, SITE } from "@/lib/constants";

export default function FeaturedReviews() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      ref={ref}
      className="section-py"
      style={{ background: "#1a4a0f" }}
      aria-labelledby="reviews-heading"
    >
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-heading text-sm mb-3"
            style={{ color: "#f5b800", letterSpacing: "0.12em" }}
          >
            CLIENT TESTIMONIALS
          </motion.p>
          <motion.h2
            id="reviews-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-white"
          >
            Trusted by Families for Decades
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {REVIEWS.map((review, i) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 40, rotateX: 8 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.15 + i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="review-card bg-white rounded-xl p-6 flex flex-col"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}
            >
              <Quote
                size={24}
                style={{ color: "#f5b800" }}
                className="mb-3"
                aria-hidden="true"
              />
              <StarRating rating={review.rating} />
              <blockquote className="font-quote text-base leading-relaxed mt-3 mb-4 flex-1" style={{ color: "#1c1c1e" }}>
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between mt-auto pt-4 border-t" style={{ borderColor: "#f0f0f0" }}>
                <div>
                  <p className="font-body font-medium text-sm" style={{ color: "#2e7d1f" }}>
                    {review.name}
                  </p>
                  <p className="font-body text-xs" style={{ color: "#888" }}>
                    {review.tenure} · {review.date}
                  </p>
                </div>
                {/* Avatar initial */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "#f5b800" }}
                  aria-hidden="true"
                >
                  <span className="font-heading text-sm" style={{ color: "#1c1c1e" }}>
                    {review.initials}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Google badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <div
            className="flex items-center gap-3 bg-white rounded-full px-6 py-3"
            style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}
          >
            <StarRating rating={4} />
            <span className="font-display font-bold text-xl" style={{ color: "#1c1c1e" }}>
              4.2 / 5
            </span>
            <span className="font-body text-sm" style={{ color: "#666" }}>on Google</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/reviews"
              className="btn btn-outline-gold"
              style={{ padding: "0.625rem 1.5rem", fontSize: "0.875rem" }}
            >
              <span>All Reviews</span>
            </Link>
            <a
              href={SITE.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm"
              style={{ color: "rgba(249,246,239,0.6)" }}
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="font-body">View on Google Maps</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
