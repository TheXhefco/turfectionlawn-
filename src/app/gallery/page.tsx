"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import SectionDivider from "@/components/ui/SectionDivider";
import CTABanner from "@/components/ui/CTABanner";

const CATEGORIES = ["All", "Residential", "Commercial", "Waterfront", "Before & After"] as const;
type Category = (typeof CATEGORIES)[number];

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
  location: string;
  span?: "tall" | "wide" | "normal";
}

const GALLERY_ITEMS: GalleryItem[] = [
  // ── Residential ──────────────────────────────────────────
  {
    id: "g1",
    src: "/images/449385172_498222549382273_2282315845167281421_n.jpg",
    alt: "Panoramic view of a lush green residential property with new home in Polk County",
    category: "Residential",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g2",
    src: "/images/489993095_697540902783769_1213938770145392534_n.jpg",
    alt: "Beautiful new home with freshly installed lawn and paver driveway",
    category: "Residential",
    location: "Fort Meade, FL",
    span: "tall",
  },
  {
    id: "g3",
    src: "/images/489994526_697540816117111_7309449793390874868_n.jpg",
    alt: "Close-up of a new home's manicured front lawn — bright and healthy turf",
    category: "Residential",
    location: "Fort Meade, FL",
  },
  {
    id: "g4",
    src: "/images/489841069_697540892783770_5523397266393095084_n.jpg",
    alt: "Rural residential property with large freshly mowed lawn and workshop",
    category: "Residential",
    location: "Polk County, FL",
  },
  {
    id: "g5",
    src: "/images/480574324_681724354333920_4056750118065151354_n.jpg",
    alt: "Residential backyard with fire pit surrounded by a lush, healthy green lawn",
    category: "Residential",
    location: "Fort Meade, FL",
  },
  {
    id: "g6",
    src: "/images/481258247_692461929926829_6797620755156290288_n.jpg",
    alt: "Freshly maintained residential front yard — crew member completing service",
    category: "Residential",
    location: "Polk County, FL",
  },
  // ── Commercial ───────────────────────────────────────────
  {
    id: "g7",
    src: "/images/475974892_669795695526786_6609444675738276085_n.jpg",
    alt: "Retirement community street lined with live oak trees draped in Spanish moss",
    category: "Commercial",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g8",
    src: "/images/297048927_183142430858784_1942430510353248257_n.jpg",
    alt: "TURFection-maintained retirement community — American flags and manicured grounds",
    category: "Commercial",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g9",
    src: "/images/508017178_746912251179967_9171660334944723306_n.jpg",
    alt: "Midgard Self Storage — commercial property landscaping and grounds maintenance",
    category: "Commercial",
    location: "Polk County, FL",
  },
  {
    id: "g10",
    src: "/images/450342077_505088498695678_7047550320157734002_n.jpg",
    alt: "Retirement community waterfront grounds — lighthouse feature and lush turf",
    category: "Commercial",
    location: "Polk County, FL",
  },
  {
    id: "g11",
    src: "/images/450483832_505088475362347_4167919407646664136_n.jpg",
    alt: "Retirement community waterfront lawn with palm tree and footbridge",
    category: "Commercial",
    location: "Polk County, FL",
  },
  {
    id: "g12",
    src: "/images/481978380_692461086593580_4838947458421123777_n.jpg",
    alt: "Commercial roadside curb mowing — precision edging along road shoulder",
    category: "Commercial",
    location: "Polk County, FL",
  },
  {
    id: "g13",
    src: "/images/481454490_692460899926932_6736099350076109177_n.jpg",
    alt: "Commercial roadside median strip — freshly mowed and edged",
    category: "Commercial",
    location: "Polk County, FL",
  },
  // ── Waterfront ───────────────────────────────────────────
  {
    id: "g14",
    src: "/images/482086172_672437161960810_305241054129857022_n.jpg",
    alt: "TURFection crew member trimming along a lakefront embankment",
    category: "Waterfront",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g15",
    src: "/images/482074832_672503881954138_8183186869966625103_n.jpg",
    alt: "Lakefront embankment — before trim, overgrown grass along waterway",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  {
    id: "g16",
    src: "/images/482203041_672503858620807_8368889395621909283_n.jpg",
    alt: "Waterway bank after TURFection service — clean slope and retaining wall",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  {
    id: "g17",
    src: "/images/482205920_672503898620803_7360832282575360038_n.jpg",
    alt: "Trimmer resting on freshly cut waterway slope beside dock and lake",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  {
    id: "g18",
    src: "/images/482093998_672503931954133_5163812975084660576_n.jpg",
    alt: "Neatly trimmed lakefront bank with wooden retaining posts",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  {
    id: "g19",
    src: "/images/482030767_672503861954140_1127318364109829001_n.jpg",
    alt: "Sloped dock embankment — freshly mowed waterfront lawn",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  {
    id: "g20",
    src: "/images/450558989_505081265363068_2460714734476958634_n.jpg",
    alt: "Retirement community lakefront slope — lush green turf maintained to waterline",
    category: "Waterfront",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g21",
    src: "/images/450573983_505081098696418_9053031090049402031_n.jpg",
    alt: "Residential waterfront lawn — clean embankment leading to dock",
    category: "Waterfront",
    location: "Polk County, FL",
  },
  // ── Before & After ───────────────────────────────────────
  {
    id: "g22",
    src: "/images/449320651_2164176273946440_2338914712915201497_n.jpg",
    alt: "Before — overgrown, dry residential yard prior to TURFection service",
    category: "Before & After",
    location: "Fort Meade, FL",
  },
  {
    id: "g23",
    src: "/images/487817740_2386265861737479_3609797205105358095_n.jpg",
    alt: "After — razor-sharp curb edge line following precision edging service",
    category: "Before & After",
    location: "Polk County, FL",
  },
  {
    id: "g24",
    src: "/images/480965733_691986226641066_9024645641573588641_n.jpg",
    alt: "TURFection crew applying fertilization and weed control treatment",
    category: "Before & After",
    location: "Polk County, FL",
  },
  {
    id: "g25",
    src: "/images/481012755_666921275845732_2042530164324832355_n.jpg",
    alt: "Palm tree trimming service — bucket truck at commercial property",
    category: "Before & After",
    location: "Polk County, FL",
    span: "tall",
  },
  {
    id: "g26",
    src: "/images/496007243_720436600494199_2384927452001947641_n.jpg",
    alt: "TURFection zero-turn mower handling a waterlogged field — no job too tough",
    category: "Before & After",
    location: "Polk County, FL",
  },
  {
    id: "g27",
    src: "/images/488528595_2386265955070803_1367622811379531864_n.jpg",
    alt: "Yard cleanup complete — full bags of leaf and debris removal after service",
    category: "Before & After",
    location: "Fort Meade, FL",
  },
  {
    id: "g28",
    src: "/images/481698141_672437371960789_1757000840782039735_n.jpg",
    alt: "TURFection work truck and enclosed trailer — fully equipped for every job",
    category: "Before & After",
    location: "Fort Meade, FL",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: "40vh", paddingTop: "6rem", background: "#1a4a0f" }}
        aria-label="Gallery hero"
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
            OUR WORK
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-black text-white text-4xl md:text-6xl mb-3"
            style={{ lineHeight: 1.1 }}
          >
            Project <span style={{ color: "#f5b800" }}>Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-body text-base max-w-lg"
            style={{ color: "rgba(249,246,239,0.8)" }}
          >
            A visual showcase of residential and commercial projects delivered across
            Polk County with precision and pride.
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
              <li style={{ color: "#f5b800" }}>Gallery</li>
            </ol>
          </motion.nav>
        </div>
        <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
      </section>

      {/* Gallery */}
      <section className="section-py" style={{ background: "#f9f6ef" }} aria-label="Photo gallery">
        <div className="container-site">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-12" role="tablist" aria-label="Gallery filter">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className="font-heading text-sm px-6 py-2.5 rounded-full transition-all duration-200"
                style={{
                  letterSpacing: "0.08em",
                  background: activeCategory === cat ? "#f5b800" : "white",
                  color: activeCategory === cat ? "#1c1c1e" : "#555",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                  borderBottom: activeCategory === cat ? "2px solid #e8a000" : "2px solid transparent",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.button
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  onClick={() => setLightboxItem(item)}
                  className="group relative w-full overflow-hidden rounded-xl break-inside-avoid cursor-pointer"
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  aria-label={`View ${item.alt}`}
                >
                  <div
                    className="relative"
                    style={{
                      height: item.span === "tall" ? "360px" : "240px",
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center"
                      style={{ background: "rgba(13,43,5,0.75)" }}
                      aria-hidden="true"
                    >
                      <ZoomIn size={32} style={{ color: "#f5b800" }} />
                      <p className="font-heading text-sm text-white mt-2" style={{ letterSpacing: "0.08em" }}>
                        {item.category}
                      </p>
                      <p className="font-body text-xs mt-1" style={{ color: "rgba(255,255,255,0.65)" }}>
                        {item.location}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(13,43,5,0.95)" }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxItem.src.replace("w=800", "w=1200")}
                alt={lightboxItem.alt}
                width={1200}
                height={800}
                className="object-contain w-full h-auto max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: "rgba(0,0,0,0.6)" }}>
                <p className="font-body text-sm text-white">{lightboxItem.alt}</p>
                <p className="font-heading text-xs mt-0.5" style={{ color: "#f5b800", letterSpacing: "0.08em" }}>
                  {lightboxItem.category} · {lightboxItem.location}
                </p>
              </div>
              <button
                className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.6)" }}
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
              >
                <X size={20} style={{ color: "#f5b800" }} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTABanner />
    </>
  );
}
