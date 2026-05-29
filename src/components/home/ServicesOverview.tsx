"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Scissors, Layers, Droplets, Wind, Building2, Shield } from "lucide-react";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
  scissors: <Scissors size={22} aria-hidden="true" />,
  layers: <Layers size={22} aria-hidden="true" />,
  droplets: <Droplets size={22} aria-hidden="true" />,
  wind: <Wind size={22} aria-hidden="true" />,
  building2: <Building2 size={22} aria-hidden="true" />,
  shield: <Shield size={22} aria-hidden="true" />,
};

export default function ServicesOverview() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      id="services-section"
      ref={ref}
      className="section-py"
      style={{ background: "#f9f6ef" }}
      aria-labelledby="services-heading"
    >
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-heading text-base mb-3"
            style={{ color: "#f5b800", letterSpacing: "0.12em" }}
          >
            OUR SERVICES
          </motion.p>
          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl mb-4"
            style={{ color: "#1c1c1e" }}
          >
            Everything Your Property Needs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-lg max-w-xl mx-auto"
            style={{ color: "#4a4a4a" }}
          >
            From routine maintenance to full-scale landscaping — we do it right.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08 }}
              className="service-card group relative overflow-hidden rounded-xl bg-white"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}
            >
              {/* Image zone */}
              <div className="relative h-48 overflow-hidden clip-card">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                {/* Gold hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-80 transition-opacity duration-300"
                  style={{ background: "rgba(245,184,0,0.35)" }}
                  aria-hidden="true"
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className="font-heading text-xs px-3 py-1 rounded-full text-white"
                    style={{ background: service.color, letterSpacing: "0.08em" }}
                  >
                    {ICONS[service.icon]}&nbsp;
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: "#2e7d1f" }}>{ICONS[service.icon]}</span>
                  <h3 className="font-heading text-xl" style={{ color: "#1c1c1e", letterSpacing: "0.05em" }}>
                    {service.title}
                  </h3>
                </div>
                <p className="font-body text-sm mb-4" style={{ color: "#666", lineHeight: 1.6 }}>
                  {service.description}
                </p>
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group/link"
                  style={{ color: "#f5b800" }}
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span className="font-heading" style={{ letterSpacing: "0.06em" }}>Learn More</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all services */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-12"
        >
          <Link href="/services" className="btn btn-dark">
            <span>View All Services</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
