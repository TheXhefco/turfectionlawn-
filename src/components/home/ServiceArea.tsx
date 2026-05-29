"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function ServiceArea() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{ background: "#f9f6ef" }}
      aria-labelledby="area-heading"
    >
      {/* Diagonal decorative accent */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-5"
        style={{ background: "linear-gradient(135deg, transparent 40%, #2e7d1f 40%)" }}
        aria-hidden="true"
      />

      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — map embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.65 }}
            className="rounded-xl overflow-hidden relative"
            style={{
              height: "420px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
            }}
          >
            <iframe
              title="TURFection location — Fort Meade, FL"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3527.7!2d-81.7632!3d27.7383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dce9e2e2e2e2e3%3A0x0!2sFort+Meade%2C+FL+33841!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "saturate(0.7)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Right — info card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <p
              className="font-heading text-sm mb-3"
              style={{ color: "#f5b800", letterSpacing: "0.12em" }}
            >
              SERVICE AREA
            </p>
            <h2
              id="area-heading"
              className="font-display font-bold text-3xl md:text-4xl mb-6 leading-tight"
              style={{ color: "#1c1c1e" }}
            >
              Serving Fort Meade &amp; All of Polk County
            </h2>

            <p className="font-body text-base mb-8" style={{ color: "#555", lineHeight: 1.75 }}>
              We provide professional lawn care and landscaping services throughout
              Central Florida&apos;s Polk County — from Fort Meade to surrounding residential
              neighborhoods and retirement communities.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin size={20} style={{ color: "#f5b800", marginTop: 2 }} className="flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-body font-medium" style={{ color: "#1c1c1e" }}>Our Location</p>
                  <a
                    href={SITE.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm hover:underline"
                    style={{ color: "#666" }}
                  >
                    {SITE.address}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={20} style={{ color: "#f5b800", marginTop: 2 }} className="flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-body font-medium" style={{ color: "#1c1c1e" }}>Give Us a Call</p>
                  <a
                    href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                    className="font-display font-bold text-2xl"
                    style={{ color: "#f5b800" }}
                  >
                    {SITE.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock size={20} style={{ color: "#f5b800", marginTop: 2 }} className="flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-body font-medium" style={{ color: "#1c1c1e" }}>Hours of Operation</p>
                  <p className="font-body text-sm" style={{ color: "#666" }}>
                    Monday – Friday · 7:00 AM – 3:00 PM
                  </p>
                  <p className="font-body text-xs mt-0.5" style={{ color: "#999" }}>
                    Saturday &amp; Sunday: Closed
                  </p>
                </div>
              </li>
            </ul>

            <Link href="/contact" className="btn btn-primary">
              <span>Request Service</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
