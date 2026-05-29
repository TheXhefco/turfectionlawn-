"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Scissors,
  Layers,
  Droplets,
  Wind,
  Building2,
  Shield,
  CheckCircle2,
  ArrowRight,
  Award,
  ShieldCheck,
  Users,
} from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";
import SectionDivider from "@/components/ui/SectionDivider";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ReactNode> = {
  scissors: <Scissors size={28} />,
  layers: <Layers size={28} />,
  droplets: <Droplets size={28} />,
  wind: <Wind size={28} />,
  building2: <Building2 size={28} />,
  shield: <Shield size={28} />,
};

const SERVICE_DETAILS: Record<string, { bullets: string[]; alt: boolean }> = {
  "lawn-maintenance": {
    bullets: [
      "Weekly or bi-weekly mowing schedules",
      "Professional edging along driveways & walkways",
      "Trimming around obstacles and landscaping",
      "Blowing & cleanup of all clippings",
      "Height adjustments for seasonal conditions",
      "Consistent crew for familiarity with your property",
    ],
    alt: false,
  },
  "sod-installation": {
    bullets: [
      "Site preparation and old lawn removal",
      "Soil grading for optimal drainage",
      "Premium Florida-grade sod selection",
      "Expert installation with tight seams",
      "Post-install watering guidance",
      "Satisfaction guarantee on all sod work",
    ],
    alt: true,
  },
  fertilization: {
    bullets: [
      "Soil analysis and customized nutrient programs",
      "Pre-emergent weed prevention applications",
      "Post-emergent spot treatment",
      "Seasonal granular and liquid programs",
      "Overseeding and power-seeding services",
      "Environmentally responsible product selection",
    ],
    alt: false,
  },
  aeration: {
    bullets: [
      "Core aeration to decompact dense soil",
      "Improved water and nutrient penetration",
      "Overseeding for thicker turf coverage",
      "Best performed in spring or fall seasons",
      "Reduces lawn stress from heat and drought",
      "Promotes deep, healthy root systems",
    ],
    alt: true,
  },
  commercial: {
    bullets: [
      "HOA and retirement community maintenance contracts",
      "Commercial property curb appeal programs",
      "Large-scale landscape installation",
      "Multi-property management capabilities",
      "Scheduled maintenance with reporting",
      "Flexible contracts for any commercial need",
    ],
    alt: false,
  },
  "pest-treatment": {
    bullets: [
      "Grub prevention and control",
      "Flea and tick perimeter treatment",
      "Chinch bug and armyworm applications",
      "Mole control and deterrents",
      "Insect perimeter treatments for outdoor comfort",
      "Licensed and properly certified applications",
    ],
    alt: true,
  },
};

function PageHero() {
  return (
    <section
      className="relative flex items-end"
      style={{ minHeight: "45vh", paddingTop: "6rem", background: "#1a4a0f" }}
      aria-label="Services hero"
    >
      {/* Diagonal gold accent */}
      <div
        className="absolute top-0 right-0 w-80 h-full opacity-10"
        style={{ background: "linear-gradient(135deg, transparent 50%, #f5b800 50%)" }}
        aria-hidden="true"
      />

      <div className="container-site pb-20 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-heading text-sm mb-3"
          style={{ color: "#f5b800", letterSpacing: "0.12em" }}
        >
          WHAT WE DO
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display font-black text-white text-4xl md:text-6xl mb-4"
          style={{ lineHeight: 1.1 }}
        >
          Professional Lawn &amp;{" "}
          <span style={{ color: "#f5b800" }}>Landscape Services</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="font-body text-lg max-w-xl"
          style={{ color: "rgba(249,246,239,0.8)" }}
        >
          From routine weekly mowing to full-scale commercial landscaping — every service
          delivered with nearly 30 years of expertise.
        </motion.p>

        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          aria-label="Breadcrumb"
          className="mt-5"
        >
          <ol className="flex items-center gap-2 text-xs font-body" style={{ color: "rgba(249,246,239,0.5)" }}>
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li style={{ color: "#f5b800" }}>Services</li>
          </ol>
        </motion.nav>
      </div>

      <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
    </section>
  );
}

function ServiceNav() {
  return (
    <section style={{ background: "#f9f6ef" }} className="py-8">
      <div className="container-site">
        <div className="flex flex-wrap gap-3 justify-center">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="font-heading text-sm px-5 py-2.5 rounded-full transition-all duration-200 border-2"
              style={{
                color: "#1a4a0f",
                borderColor: "rgba(26,74,15,0.3)",
                letterSpacing: "0.08em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#f5b800";
                (e.currentTarget as HTMLElement).style.borderColor = "#f5b800";
                (e.currentTarget as HTMLElement).style.color = "#1c1c1e";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(26,74,15,0.3)";
                (e.currentTarget as HTMLElement).style.color = "#1a4a0f";
              }}
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceDetail({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  const detail = SERVICE_DETAILS[service.id] || { bullets: [], alt: false };
  const isAlt = detail.alt;

  return (
    <section
      id={service.id}
      ref={ref}
      className="section-py"
      style={{ background: isAlt ? "#f0ede8" : "#ffffff" }}
      aria-labelledby={`service-${service.id}-heading`}
    >
      <div className="container-site">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isAlt ? "lg:[&>*:first-child]:order-last" : ""}`}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isAlt ? 40 : -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative rounded-xl overflow-hidden clip-card-lg"
            style={{ height: "380px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading={index === 0 ? "eager" : "lazy"}
            />
            {/* Gold badge */}
            <div className="absolute bottom-6 left-6">
              <span
                className="font-heading text-sm px-4 py-2 rounded-full flex items-center gap-2"
                style={{ background: "#f5b800", color: "#1c1c1e", letterSpacing: "0.06em" }}
              >
                <span>{ICON_MAP[service.icon]}</span>
                <span>{service.title}</span>
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isAlt ? -40 : 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span style={{ color: "#f5b800" }}>{ICON_MAP[service.icon]}</span>
              <p className="font-heading text-sm" style={{ color: "#f5b800", letterSpacing: "0.12em" }}>
                SERVICE {String(index + 1).padStart(2, "0")}
              </p>
            </div>

            <h2
              id={`service-${service.id}-heading`}
              className="font-display font-bold text-3xl md:text-4xl mb-4"
              style={{ color: "#1c1c1e" }}
            >
              {service.title}
            </h2>

            <p className="font-body text-base mb-6" style={{ color: "#555", lineHeight: 1.75 }}>
              {service.description} Our experienced team brings nearly 30 years of Central
              Florida expertise to ensure every job meets the highest standards.
            </p>

            <ul className="space-y-2.5 mb-8">
              {detail.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#2e7d1f" }}
                    aria-hidden="true"
                  />
                  <span className="font-body text-sm" style={{ color: "#444" }}>{b}</span>
                </li>
              ))}
            </ul>

            <Link href="/contact" className="btn btn-primary">
              <span>Request This Service</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  const PILLARS = [
    {
      icon: <Award size={32} aria-hidden="true" />,
      title: "Trained Professionals",
      desc: "Every member of our crew is trained, background-checked, and equipped with professional-grade tools.",
    },
    {
      icon: <ShieldCheck size={32} aria-hidden="true" />,
      title: "Licensed & Insured",
      desc: "We carry full liability insurance and all required Florida state licenses — protecting you and your property.",
    },
    {
      icon: <Users size={32} aria-hidden="true" />,
      title: "Family-Owned",
      desc: "The Lott family personally oversees every client relationship. You're not a number — you're a neighbor.",
    },
  ];

  return (
    <section
      ref={ref}
      className="section-py"
      style={{ background: "#f9f6ef" }}
      aria-labelledby="why-heading"
    >
      <div className="container-site">
        <div className="text-center mb-14">
          <motion.h2
            id="why-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl md:text-5xl"
            style={{ color: "#1c1c1e" }}
          >
            Why Choose TURFection?
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="bg-white rounded-xl p-8 text-center"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ background: "rgba(245,184,0,0.12)", color: "#f5b800" }}
              >
                {p.icon}
              </div>
              <h3 className="font-heading text-xl mb-3" style={{ color: "#1c1c1e", letterSpacing: "0.05em" }}>
                {p.title}
              </h3>
              <p className="font-body text-sm" style={{ color: "#666", lineHeight: 1.7 }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero />
      <ServiceNav />
      {SERVICES.map((s, i) => (
        <ServiceDetail key={s.id} service={s} index={i} />
      ))}
      <SectionDivider fromColor="#f0ede8" toColor="#f9f6ef" direction="down" />
      <WhyChoose />
      <CTABanner />
    </>
  );
}
