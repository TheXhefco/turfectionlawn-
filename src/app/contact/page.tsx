"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ExternalLink,
  Send,
} from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import SectionDivider from "@/components/ui/SectionDivider";
import { SITE } from "@/lib/constants";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    serviceType: "",
    propertyType: "",
    message: "",
  });
  const [status, setStatus] = useState<FormState>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: "38vh", paddingTop: "6rem", background: "#1a4a0f" }}
        aria-label="Contact hero"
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
            GET IN TOUCH
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-black text-white text-4xl md:text-6xl mb-3"
            style={{ lineHeight: 1.1 }}
          >
            Request a <span style={{ color: "#f5b800" }}>Free Quote</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-body text-lg"
            style={{ color: "rgba(249,246,239,0.8)" }}
          >
            Fill out the form below or give us a call — we respond fast.
          </motion.p>
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            aria-label="Breadcrumb"
            className="mt-5"
          >
            <ol className="flex items-center gap-2 text-xs font-body" style={{ color: "rgba(249,246,239,0.5)" }}>
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li style={{ color: "#f5b800" }}>Contact</li>
            </ol>
          </motion.nav>
        </div>
        <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
      </section>

      {/* Main Content */}
      <section className="section-py" style={{ background: "#f9f6ef" }} aria-labelledby="contact-heading">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form — 3/5 */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-3"
            >
              <h2 id="contact-heading" className="font-display font-bold text-3xl mb-2" style={{ color: "#1c1c1e" }}>
                Request a Free Quote
              </h2>
              <p className="font-body text-sm mb-8" style={{ color: "#666" }}>
                We serve all of Polk County. No obligation — just honest answers.
              </p>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-16 px-8 bg-white rounded-2xl"
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle2
                      size={56}
                      style={{ color: "#2e7d1f" }}
                      aria-hidden="true"
                    />
                  </motion.div>
                  <h3 className="font-display font-bold text-2xl mt-5 mb-3" style={{ color: "#1c1c1e" }}>
                    Request Sent!
                  </h3>
                  <p className="font-body text-base" style={{ color: "#666" }}>
                    Thank you for reaching out. The TURFection team will contact you
                    within one business day to discuss your property&apos;s needs.
                  </p>
                  <a
                    href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                    className="btn btn-primary mt-8"
                    style={{ fontSize: "1rem" }}
                  >
                    <Phone size={16} aria-hidden="true" />
                    <span>Call Us Now: {SITE.phone}</span>
                  </a>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white rounded-2xl p-8 md:p-10"
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}
                  aria-label="Quote request form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                    {/* Full Name */}
                    <div className="input-wrap sm:col-span-2">
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder=" "
                        required
                        aria-required="true"
                      />
                      <label htmlFor="fullName">Full Name *</label>
                    </div>

                    {/* Phone */}
                    <div className="input-wrap">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder=" "
                        required
                        aria-required="true"
                      />
                      <label htmlFor="phone">Phone Number * (863 or 727)</label>
                    </div>

                    {/* Email */}
                    <div className="input-wrap">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder=" "
                        required
                        aria-required="true"
                      />
                      <label htmlFor="email">Email Address *</label>
                    </div>

                    {/* Service Type */}
                    <div className="input-wrap sm:col-span-2">
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={form.serviceType}
                        onChange={handleChange}
                        required
                        aria-required="true"
                      >
                        <option value="" disabled />
                        <option>Lawn Maintenance</option>
                        <option>Sod Installation</option>
                        <option>Commercial Landscaping</option>
                        <option>Fertilization &amp; Weed Control</option>
                        <option>Aeration</option>
                        <option>Pest &amp; Grub Treatment</option>
                        <option>Other</option>
                      </select>
                      <label htmlFor="serviceType">Service Type *</label>
                      <div
                        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                        style={{ color: "#999" }}
                      >
                        ▾
                      </div>
                    </div>
                  </div>

                  {/* Property Type */}
                  <fieldset className="mb-6">
                    <legend className="font-body text-sm mb-3" style={{ color: "#888" }}>
                      Property Type
                    </legend>
                    <div className="flex gap-6">
                      {["Residential", "Commercial"].map((type) => (
                        <label
                          key={type}
                          className="flex items-center gap-2.5 cursor-pointer font-body text-base"
                          style={{ color: "#444" }}
                        >
                          <input
                            type="radio"
                            name="propertyType"
                            value={type}
                            checked={form.propertyType === type}
                            onChange={handleChange}
                            className="accent-gold w-4 h-4"
                          />
                          {type}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* Message */}
                  <div className="input-wrap">
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder=" "
                      rows={4}
                    />
                    <label htmlFor="message">Message / Special Instructions</label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-full mt-2"
                    disabled={status === "submitting"}
                    style={{ justifyContent: "center" }}
                  >
                    {status === "submitting" ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send My Request</span>
                        <Send size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="font-body text-xs text-center mt-4" style={{ color: "#bbb" }}>
                    By submitting, you agree to be contacted by TURFection Lawn Care Services.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Contact Info — 2/5 */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              {/* Logo mark */}
              <div className="text-center py-8 rounded-2xl" style={{ background: "#1a4a0f" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logos/logo.png"
                  alt="TURFection logo mark"
                  width={64}
                  height={64}
                  style={{ width: 64, height: 64, objectFit: "contain", mixBlendMode: "screen", margin: "0 auto 0.75rem" }}
                />
                <p className="font-heading text-2xl text-white" style={{ letterSpacing: "0.06em" }}>
                  TURF<span style={{ color: "#f5b800" }}>ection</span>
                </p>
                <p className="font-body text-xs mt-1" style={{ color: "rgba(249,246,239,0.5)" }}>
                  Polk County, FL · Since 1996
                </p>
              </div>

              {/* Contact Details */}
              <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
                <ul className="space-y-5">
                  <li>
                    <p className="font-heading text-xs mb-1.5" style={{ color: "#f5b800", letterSpacing: "0.1em" }}>PRIMARY PHONE</p>
                    <a
                      href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                      className="flex items-center gap-3 font-display font-bold text-2xl hover:opacity-80 transition-opacity"
                      style={{ color: "#1c1c1e" }}
                    >
                      <Phone size={20} style={{ color: "#f5b800" }} aria-hidden="true" />
                      {SITE.phone}
                    </a>
                  </li>
                  <li>
                    <p className="font-heading text-xs mb-1.5" style={{ color: "#f5b800", letterSpacing: "0.1em" }}>SECONDARY PHONE</p>
                    <a
                      href={`tel:${SITE.phoneAlt.replace(/\D/g, "")}`}
                      className="flex items-center gap-3 font-body text-base hover:opacity-80 transition-opacity"
                      style={{ color: "#1c1c1e" }}
                    >
                      <Phone size={16} style={{ color: "#aaa" }} aria-hidden="true" />
                      {SITE.phoneAlt}
                    </a>
                  </li>
                  <li className="border-t pt-4" style={{ borderColor: "#f0f0f0" }}>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="flex items-center gap-3 font-body text-sm hover:opacity-80 transition-opacity"
                      style={{ color: "#555" }}
                    >
                      <Mail size={16} style={{ color: "#f5b800" }} aria-hidden="true" />
                      {SITE.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 font-body text-sm hover:opacity-80 transition-opacity"
                      style={{ color: "#555" }}
                    >
                      <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#f5b800" }} aria-hidden="true" />
                      {SITE.address}
                    </a>
                  </li>
                  <li>
                    <div className="flex items-start gap-3">
                      <Clock size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#f5b800" }} aria-hidden="true" />
                      <div className="font-body text-sm" style={{ color: "#555" }}>
                        <p>Mon – Fri: 7:00 AM – 3:00 PM</p>
                        <p style={{ color: "#bbb" }}>Sat – Sun: Closed</p>
                      </div>
                    </div>
                  </li>
                </ul>

                {/* Social */}
                <div className="flex gap-3 mt-6 pt-5 border-t" style={{ borderColor: "#f0f0f0" }}>
                  {[
                    { href: SITE.facebook, label: "Facebook", icon: <FaFacebook size={16} /> },
                    { href: SITE.linkedin, label: "LinkedIn", icon: <FaLinkedin size={16} /> },
                    { href: SITE.googleMaps, label: "Google Maps", icon: <ExternalLink size={16} /> },
                  ].map(({ href, label, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200"
                      style={{ borderColor: "#e5e5e5", color: "#999" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "#f5b800";
                        (e.currentTarget as HTMLElement).style.color = "#f5b800";
                        (e.currentTarget as HTMLElement).style.transform = "scale(1.15)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "#e5e5e5";
                        (e.currentTarget as HTMLElement).style.color = "#999";
                        (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                      }}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Embedded Map */}
              <div className="rounded-2xl overflow-hidden" style={{ height: "280px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
                <iframe
                  title="TURFection location — Fort Meade, FL"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3527.7!2d-81.7632!3d27.7383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFort+Meade%2C+FL+33841!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
