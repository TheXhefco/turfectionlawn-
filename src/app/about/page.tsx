"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, Heart, Handshake, Home } from "lucide-react";
import CTABanner from "@/components/ui/CTABanner";
import SectionDivider from "@/components/ui/SectionDivider";
import { TEAM, TIMELINE } from "@/lib/constants";

function PageHero() {
  return (
    <section
      className="relative flex items-end overflow-hidden"
      style={{ minHeight: "55vh", paddingTop: "6rem", background: "#1a4a0f" }}
      aria-label="About hero"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/475974892_669795695526786_6609444675738276085_n.jpg"
          alt="Beautiful retirement community maintained by TURFection in Polk County, Florida"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
          priority
        />
      </div>
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10"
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
          OUR HERITAGE
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display font-black text-white text-4xl md:text-6xl mb-4"
          style={{ lineHeight: 1.1 }}
        >
          Almost 30 Years of{" "}
          <span style={{ color: "#f5b800" }}>Lawn Care Excellence</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="font-body text-lg max-w-xl"
          style={{ color: "rgba(249,246,239,0.8)" }}
        >
          A family business, a Fort Meade institution, and a promise kept — every yard,
          every week, for nearly three decades.
        </motion.p>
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
            <li style={{ color: "#f5b800" }}>About Us</li>
          </ol>
        </motion.nav>
      </div>
      <SectionDivider fromColor="#1a4a0f" toColor="#ffffff" direction="down" />
    </section>
  );
}

function OurStory() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-py" style={{ background: "#ffffff" }} aria-labelledby="story-heading">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-heading text-sm mb-3" style={{ color: "#f5b800", letterSpacing: "0.12em" }}>
              OUR STORY
            </p>
            <h2 id="story-heading" className="font-display font-bold text-3xl md:text-4xl mb-6" style={{ color: "#1c1c1e" }}>
              Roots Run Deep in Fort Meade
            </h2>
            <div className="space-y-4 font-body text-base" style={{ color: "#555", lineHeight: 1.8 }}>
              <p>
                TURFection was born on October 31, 1996, from a simple belief: that every property
                owner in Central Florida deserves reliable, honest, and expert lawn care. Dru K. Lott
                founded the company in Fort Meade — and from day one, it was a family affair.
              </p>
              <p>
                Formally incorporated in the State of Florida in 2001, TURFection grew from serving
                individual homeowners to managing retirement communities, commercial properties, and
                multi-property HOA contracts across Polk County.
              </p>
              <p>
                Today, Candice Lott serves as President and Reese A. Lott as COO — bringing fresh
                leadership while honoring the values that built the company&apos;s nearly 30-year
                reputation: reliability, honesty, and family.
              </p>
            </div>

            <blockquote className="mt-8 pl-6 relative" style={{ borderLeft: "3px solid #f5b800" }}>
              <Quote size={18} className="absolute -top-1 -left-1" style={{ color: "#f5b800" }} aria-hidden="true" />
              <p className="font-quote text-lg" style={{ color: "#1c1c1e" }}>
                &ldquo;People will forget what you said, people will forget what you did, but people
                will always remember how you made them feel.&rdquo;
              </p>
              <cite className="font-body text-sm mt-2 block not-italic" style={{ color: "#888" }}>
                — Dru K. Lott, CEO &amp; Founder
              </cite>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative rounded-2xl overflow-hidden clip-card-lg"
            style={{ height: "500px", boxShadow: "0 12px 48px rgba(0,0,0,0.12)" }}
          >
            <Image
              src="/images/481698141_672437371960789_1757000840782039735_n.jpg"
              alt="TURFection work truck and trailer — ready for service across Polk County"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      ref={ref}
      className="section-py"
      style={{ background: "#f9f6ef" }}
      aria-labelledby="timeline-heading"
    >
      <div className="container-site">
        <div className="text-center mb-14">
          <motion.h2
            id="timeline-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl md:text-5xl"
            style={{ color: "#1c1c1e" }}
          >
            Our Journey
          </motion.h2>
        </div>

        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5 hidden sm:block"
            style={{ background: "rgba(245,184,0,0.3)" }}
            aria-hidden="true"
          />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -32 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
                className="flex gap-6"
              >
                {/* Pulse dot */}
                <div className="relative flex-shrink-0 hidden sm:flex flex-col items-center">
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center z-10"
                    style={{ background: "#f5b800" }}
                    animate={isInView ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                  >
                    <span className="font-heading text-xs" style={{ color: "#1c1c1e", letterSpacing: "0.04em" }}>
                      {item.year.length <= 4 ? item.year.slice(-2) : "→"}
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="bg-white rounded-xl p-6 flex-1" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
                  <p className="font-heading text-lg mb-1" style={{ color: "#f5b800", letterSpacing: "0.08em" }}>
                    {item.year}
                  </p>
                  <h3 className="font-display font-bold text-xl mb-2" style={{ color: "#1c1c1e" }}>
                    {item.title}
                  </h3>
                  <p className="font-body text-sm" style={{ color: "#666", lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      ref={ref}
      className="section-py"
      style={{ background: "#ffffff" }}
      aria-labelledby="team-heading"
    >
      <div className="container-site">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-heading text-sm mb-3"
            style={{ color: "#f5b800", letterSpacing: "0.12em" }}
          >
            LEADERSHIP
          </motion.p>
          <motion.h2
            id="team-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl"
            style={{ color: "#1c1c1e" }}
          >
            Meet the Lott Family
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
              className="group bg-white rounded-xl overflow-hidden border-2 transition-all duration-300"
              style={{
                borderColor: "transparent",
                boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#f5b800";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "transparent";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.07)";
              }}
            >
              {/* Avatar */}
              <div
                className="h-48 flex items-center justify-center relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, #1a4a0f, #2e7d1f)" }}
              >
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-display font-black"
                  style={{ background: "rgba(245,184,0,0.2)", color: "#f5b800", border: "3px solid #f5b800" }}
                >
                  {member.initials}
                </div>
                {/* Diagonal clip */}
                <div
                  className="absolute bottom-0 right-0 w-20 h-20 opacity-20"
                  style={{ background: "#f5b800", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                  aria-hidden="true"
                />
              </div>

              <div className="p-6">
                <h3 className="font-display font-bold text-xl mb-1" style={{ color: "#1c1c1e" }}>
                  {member.name}
                </h3>
                <p className="font-heading text-sm mb-4" style={{ color: "#f5b800", letterSpacing: "0.06em" }}>
                  {member.title}
                </p>
                <p className="font-body text-sm" style={{ color: "#666", lineHeight: 1.7 }}>
                  {member.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OurValues() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  const VALUES = [
    {
      icon: <Handshake size={32} aria-hidden="true" />,
      title: "Reliability",
      desc: "We show up. Every time. On schedule, as promised — rain or shine. Our 20+ year client relationships are proof.",
    },
    {
      icon: <Heart size={32} aria-hidden="true" />,
      title: "Honesty",
      desc: "We quote fair prices, deliver what we promise, and tell you the truth about what your property needs.",
    },
    {
      icon: <Home size={32} aria-hidden="true" />,
      title: "Family",
      desc: "We treat your property like our own — because for nearly 30 years, you've been part of our TURFection family.",
    },
  ];

  return (
    <section
      ref={ref}
      className="section-py"
      style={{ background: "#1a4a0f" }}
      aria-labelledby="values-heading"
    >
      <div className="container-site">
        <div className="text-center mb-14">
          <motion.h2
            id="values-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl md:text-5xl text-white"
          >
            Our Core Values
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="text-center"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ background: "rgba(245,184,0,0.15)", color: "#f5b800" }}
              >
                {v.icon}
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">{v.title}</h3>
              <p className="font-body text-base" style={{ color: "rgba(249,246,239,0.75)", lineHeight: 1.75 }}>
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <OurStory />
      <SectionDivider fromColor="#ffffff" toColor="#f9f6ef" direction="down" />
      <Timeline />
      <SectionDivider fromColor="#f9f6ef" toColor="#ffffff" direction="down" />
      <TeamSection />
      <SectionDivider fromColor="#ffffff" toColor="#1a4a0f" direction="down" />
      <OurValues />
      <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
      <CTABanner />
    </>
  );
}
