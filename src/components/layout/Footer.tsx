"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink, Users } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { SITE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#1c1c1e", color: "#f9f6ef" }} role="contentinfo">
      <div className="container-site pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <FooterLogo />
            </div>
            <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(249,246,239,0.65)" }}>
              Central Florida&apos;s most trusted lawn care and landscaping company. Family-owned, licensed, and insured since 1996.
            </p>
            <div className="flex gap-3 mt-5">
              <SocialLink href={SITE.facebook} label="Facebook" icon={<FaFacebook size={16} />} />
              <SocialLink href={SITE.linkedin} label="LinkedIn" icon={<FaLinkedin size={16} />} />
              <SocialLink href={SITE.nextdoor} label="Nextdoor" icon={<Users size={16} />} />
              <SocialLink href={SITE.googleMaps} label="Google Maps" icon={<ExternalLink size={16} />} />
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3
              className="font-heading text-lg mb-5"
              style={{ color: "#f5b800", letterSpacing: "0.1em" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-sm transition-colors duration-200 hover:text-gold"
                    style={{ color: "rgba(249,246,239,0.7)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h3
              className="font-heading text-lg mb-5"
              style={{ color: "#f5b800", letterSpacing: "0.1em" }}
            >
              Contact Us
            </h3>
            <ul className="space-y-3.5">
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                  className="flex items-start gap-3 text-sm hover:text-gold transition-colors"
                  style={{ color: "rgba(249,246,239,0.7)" }}
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 text-gold" aria-hidden="true" />
                  <span>{SITE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneAlt.replace(/\D/g, "")}`}
                  className="flex items-start gap-3 text-sm hover:text-gold transition-colors"
                  style={{ color: "rgba(249,246,239,0.7)" }}
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 text-gold" aria-hidden="true" />
                  <span>{SITE.phoneAlt}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3 text-sm hover:text-gold transition-colors"
                  style={{ color: "rgba(249,246,239,0.7)" }}
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0 text-gold" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm hover:text-gold transition-colors"
                  style={{ color: "rgba(249,246,239,0.7)" }}
                >
                  <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" aria-hidden="true" />
                  <span>{SITE.address}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 — Hours */}
          <div>
            <h3
              className="font-heading text-lg mb-5"
              style={{ color: "#f5b800", letterSpacing: "0.1em" }}
            >
              Hours of Operation
            </h3>
            <div className="flex items-start gap-3 mb-4">
              <Clock size={15} className="mt-0.5 flex-shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-sm" style={{ color: "rgba(249,246,239,0.85)" }}>Monday – Friday</p>
                <p className="text-sm font-medium text-white">7:00 AM – 3:00 PM</p>
                <p className="text-sm mt-2" style={{ color: "rgba(249,246,239,0.85)" }}>Saturday – Sunday</p>
                <p className="text-sm" style={{ color: "rgba(249,246,239,0.5)" }}>Closed</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="btn btn-primary inline-flex mt-2"
              style={{ padding: "0.625rem 1.5rem", fontSize: "0.875rem" }}
            >
              <span>Request a Quote</span>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(249,246,239,0.1)" }} className="pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "rgba(249,246,239,0.4)" }}>
            <p>
              &copy; {new Date().getFullYear()} TURFection Lawn Care Services of Polk County, Inc. All rights reserved.
            </p>
            <p className="font-heading" style={{ letterSpacing: "0.08em", color: "rgba(249,246,239,0.3)" }}>
              Licensed &amp; Insured · Fort Meade, FL · Since 1996
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
      style={{
        borderColor: "rgba(249,246,239,0.15)",
        color: "rgba(249,246,239,0.5)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "#f5b800";
        (e.currentTarget as HTMLElement).style.color = "#f5b800";
        (e.currentTarget as HTMLElement).style.transform = "scale(1.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(249,246,239,0.15)";
        (e.currentTarget as HTMLElement).style.color = "rgba(249,246,239,0.5)";
        (e.currentTarget as HTMLElement).style.transform = "scale(1)";
      }}
    >
      {icon}
    </a>
  );
}

function FooterLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/logo.png"
        alt="TURFection logo mark"
        width={40}
        height={40}
        style={{ width: 40, height: 40, objectFit: "contain", mixBlendMode: "screen", flexShrink: 0 }}
      />
      <span className="font-heading text-xl text-white" style={{ letterSpacing: "0.06em" }}>
        TURF<span style={{ color: "#F5B800" }}>ection</span>
      </span>
    </div>
  );
}

