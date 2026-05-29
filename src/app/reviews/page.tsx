"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Quote, ExternalLink, Star } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import SectionDivider from "@/components/ui/SectionDivider";
import { SITE } from "@/lib/constants";

const ALL_REVIEWS = [
  {
    name: "Sherri Pear",
    initials: "SP",
    rating: 5,
    date: "Edited 1 year ago",
    tenure: "Client for 20+ years",
    localGuide: false,
    reviewCount: "3 reviews",
    text: "Turfection has been providing lawn maintenance for my family for over 20 years. I have tried other lawn services but found they were not reliable or honest especially when I was not a year-round resident. If you are thinking of hiring them, ask them to come out and do a walk-through with you so you know exactly what you're getting and they know exactly what you want done and expect. Remember, if you have a lot of lawn ornaments or sprinklers or items that prohibit easy cutting, you have to consider communicating those details clearly. Their commitment to long-term clients is second to none.",
    featured: true,
  },
  {
    name: "Natalie Wright",
    initials: "NW",
    rating: 5,
    date: "1 year ago",
    tenure: "Client for nearly 30 years",
    localGuide: false,
    reviewCount: "12 reviews",
    text: "TURFection Lawn Care Service has been taking care of our retirement community for almost 30 years. Family owned and operated, they prioritize their customers and always go over and beyond. Excellent service. Highly recommend!",
    featured: true,
  },
  {
    name: "Thomas Allen",
    initials: "TA",
    rating: 5,
    date: "6 years ago",
    tenure: "Long-time client",
    localGuide: true,
    reviewCount: "3 reviews",
    text: "Consistent, reliable, and professional. TURFection has been a staple in our community for years. The crew is knowledgeable and takes real pride in their work.",
    featured: false,
  },
  {
    name: "Shaggy Beck III",
    initials: "SB",
    rating: 5,
    date: "5 years ago",
    tenure: "",
    localGuide: false,
    reviewCount: "3 reviews",
    text: "Great service and reliable team. Always on time and the results speak for themselves. Would recommend to anyone looking for quality lawn care in Polk County.",
    featured: false,
  },
];

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: "40vh", paddingTop: "6rem", background: "#1a4a0f" }}
        aria-label="Reviews hero"
      >
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-10"
          style={{ background: "linear-gradient(135deg, transparent 50%, #f5b800 50%)" }}
          aria-hidden="true"
        />
        <div className="container-site pb-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-sm mb-3"
            style={{ color: "#f5b800", letterSpacing: "0.12em" }}
          >
            CLIENT FEEDBACK
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-black text-white text-4xl md:text-6xl mb-3"
            style={{ lineHeight: 1.1 }}
          >
            What Our Clients{" "}
            <span style={{ color: "#f5b800" }}>Are Saying</span>
          </motion.h1>
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            aria-label="Breadcrumb"
            className="mt-5"
          >
            <ol className="flex items-center gap-2 text-xs font-body" style={{ color: "rgba(249,246,239,0.5)" }}>
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li style={{ color: "#f5b800" }}>Reviews</li>
            </ol>
          </motion.nav>
        </div>
        <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
      </section>

      {/* Rating Summary */}
      <section className="section-py" style={{ background: "#f9f6ef" }} aria-labelledby="rating-heading">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-lg mx-auto bg-white rounded-2xl p-10 text-center mb-16"
            style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}
          >
            <div className="flex justify-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={28}
                  className={i < 4 ? "fill-gold text-gold" : "text-gray-300"}
                  aria-hidden="true"
                />
              ))}
            </div>
            <h2 id="rating-heading">
              <span
                className="font-display font-black text-6xl"
                style={{ color: "#1c1c1e" }}
              >
                4.2
              </span>
              <span className="font-display font-bold text-3xl" style={{ color: "#999" }}> / 5</span>
            </h2>
            <p className="font-body text-base mt-2 mb-6" style={{ color: "#666" }}>
              Based on Google Reviews
            </p>
            <a
              href={SITE.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark inline-flex"
              style={{ padding: "0.75rem 2rem" }}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>View on Google Maps</span>
            </a>
          </motion.div>

          {/* All Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {ALL_REVIEWS.map((r, i) => (
              <motion.article
                key={r.name}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
                className="review-card bg-white rounded-xl p-8"
                style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-heading text-base"
                      style={{ background: "#f5b800", color: "#1c1c1e" }}
                      aria-hidden="true"
                    >
                      {r.initials}
                    </div>
                    <div>
                      <p className="font-body font-medium" style={{ color: "#1c1c1e" }}>{r.name}</p>
                      <p className="font-body text-xs" style={{ color: "#999" }}>
                        {r.reviewCount}
                        {r.localGuide && " · Local Guide"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StarRating rating={r.rating} />
                    <p className="font-body text-xs mt-1" style={{ color: "#bbb" }}>{r.date}</p>
                  </div>
                </div>

                <Quote size={18} style={{ color: "#f5b800" }} className="mb-2" aria-hidden="true" />
                <blockquote className="font-quote text-base leading-relaxed" style={{ color: "#333" }}>
                  &ldquo;{r.text}&rdquo;
                </blockquote>

                {r.tenure && (
                  <div
                    className="mt-4 inline-block font-heading text-xs px-3 py-1 rounded-full"
                    style={{ background: "rgba(46,125,31,0.1)", color: "#2e7d1f", letterSpacing: "0.06em" }}
                  >
                    {r.tenure}
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          {/* Leave a Review CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="text-center"
          >
            <p className="font-display font-bold text-2xl mb-3" style={{ color: "#1c1c1e" }}>
              Had a great experience? Tell others.
            </p>
            <p className="font-body text-base mb-6" style={{ color: "#666" }}>
              Your review helps other Polk County families find trusted lawn care.
            </p>
            <a
              href={SITE.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Star size={16} aria-hidden="true" />
              <span>Leave a Google Review</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Featured quote — Natalie Wright */}
      <section
        className="section-py"
        style={{ background: "#1a4a0f" }}
        aria-label="Featured testimonial"
      >
        <div className="container-site max-w-3xl mx-auto text-center">
          <Quote size={36} style={{ color: "#f5b800" }} className="mx-auto mb-6" aria-hidden="true" />
          <blockquote>
            <p className="font-quote text-xl md:text-2xl text-white leading-relaxed mb-6">
              &ldquo;TURFection Lawn Care Service has been taking care of our retirement community
              for almost 30 years. Family owned and operated, they prioritize their customers and
              always go over and beyond. Excellent service. Highly recommend!&rdquo;
            </p>
            <footer>
              <cite className="font-body not-italic" style={{ color: "rgba(249,246,239,0.7)" }}>
                — <strong className="text-white">Natalie Wright</strong>, Retirement Community Client · Nearly 30 Years
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      <SectionDivider fromColor="#1a4a0f" toColor="#f5b800" direction="down" />

      <section className="py-16" style={{ background: "#f5b800" }}>
        <div className="container-site text-center">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4" style={{ color: "#1a4a0f" }}>
            Ready to Experience the TURFection Difference?
          </h2>
          <Link href="/contact" className="btn btn-dark mt-2">
            <span>Request a Free Quote</span>
          </Link>
        </div>
      </section>
    </>
  );
}
