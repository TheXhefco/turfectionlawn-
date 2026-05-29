"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const solid = !isHome || scrolled || menuOpen;

  return (
    <>
      <motion.header
        ref={navRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: solid ? "#1a4a0f" : "transparent",
          boxShadow: solid ? "0 2px 24px rgba(0,0,0,0.25)" : "none",
        }}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-18 md:h-20" style={{ height: "4.5rem" }}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group" aria-label="TURFection Home">
              <TurfectionLogo />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="nav-link font-heading text-sm"
                  style={{ color: "#ffffff" }}
                  data-active={pathname === href ? "true" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-1.5 font-body text-sm transition-colors duration-200"
                style={{ color: "rgba(255,255,255,0.85)" }}
                aria-label={`Call us at ${SITE.phone}`}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f5b800")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)")}
              >
                <Phone size={14} aria-hidden="true" />
                <span>{SITE.phone}</span>
              </a>
              <Link href="/contact" className="btn btn-primary text-sm" style={{ padding: "0.625rem 1.5rem" }}>
                <span>Free Quote</span>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-white p-2 rounded-md focus:outline-none"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 lg:hidden"
            style={{ background: "#0d2b05" }}
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06 }}
              >
                <Link
                  href={href}
                  className="nav-link font-heading text-4xl"
                  style={{ letterSpacing: "0.1em", color: "#ffffff" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4"
            >
              <Link
                href="/contact"
                className="btn btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                <span>Get a Free Quote</span>
              </Link>
            </motion.div>

            <motion.a
              href={`tel:${SITE.phone.replace(/\D/g, "")}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-sm"
            >
              <Phone size={14} />
              {SITE.phone}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function TurfectionLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/logo.png"
        alt="TURFection logo mark"
        width={44}
        height={44}
        style={{ width: 44, height: 44, objectFit: "contain", mixBlendMode: "screen", flexShrink: 0 }}
      />
      <span
        className="font-heading text-2xl leading-none"
        style={{ color: "#ffffff", letterSpacing: "0.06em" }}
      >
        TURF<span style={{ color: "#F5B800" }}>ection</span>
      </span>
    </div>
  );
}
