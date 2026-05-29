"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ShieldCheck, Home, Users } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const ITEMS = [
  {
    icon: <Award size={28} aria-hidden="true" />,
    counter: <AnimatedCounter target={29} suffix="+" />,
    label: "Years in Business",
    sub: "In Business Since 1996",
  },
  {
    icon: <ShieldCheck size={28} aria-hidden="true" />,
    counter: "Licensed & Insured",
    label: "Fully Certified",
    sub: "State of Florida",
    isText: true,
  },
  {
    icon: <Home size={28} aria-hidden="true" />,
    counter: "Residential + Commercial",
    label: "All Property Types",
    sub: "Homes & Communities",
    isText: true,
  },
  {
    icon: <Users size={28} aria-hidden="true" />,
    counter: "Family Owned",
    label: "The Lott Family",
    sub: "Three Generations",
    isText: true,
  },
];

export default function TrustBar() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      aria-label="Trust signals"
      style={{ background: "#1a4a0f" }}
    >
      <div className="container-site py-10 md:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <div style={{ color: "#f5b800" }}>{item.icon}</div>
              <p
                className="font-heading text-xl md:text-2xl text-white"
                style={{ letterSpacing: "0.04em" }}
              >
                {item.counter}
              </p>
              <p className="font-body text-xs md:text-sm" style={{ color: "rgba(249,246,239,0.6)" }}>
                {item.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
