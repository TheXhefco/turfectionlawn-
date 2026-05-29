# 🎨 TURFection Lawn Care Services — Premium Website Design Prompt
### For: Stitch AI (Senior UI/UX Designer)
### Project: Full 2D Animated Marketing & Lead-Gen Website

---

## 🧭 PROJECT BRIEF

Design a **premium, fully animated 2D marketing website** for **TURFection Lawn Care Services of Polk County, Inc.** — a family-owned, nearly-30-year-old professional lawn care and landscaping company based in Fort Meade, Central Florida. The website must communicate authority, trust, longevity, and craftsmanship, while converting visitors into booked clients.

The final design should feel like the **Rolex of lawn care websites in Central Florida** — confident, mature, polished, and unmistakably professional. It should not look like a generic contractor directory listing.

---

## 🎨 BRAND IDENTITY & LOGO ANALYSIS

### Logo Description
The TURFection logo features a **bold, angular golden-yellow letter "T"** — styled with sharp, diagonal cuts at the bottom left — with a sweeping **forest green curved blade/checkmark** element flowing from beneath the T to the right. The combination represents precision cutting, forward motion, and growth.

### Brand Colors (Primary Palette — extracted from logo)

| Color | Hex | Role |
|---|---|---|
| **TURFection Gold** | `#F5B800` | Primary brand color — CTAs, headings, highlights, hover states |
| **Lawn Green** | `#2E7D1F` | Secondary brand color — nature, growth, accents, section dividers |
| **Deep Forest** | `#1A4A0F` | Dark green — backgrounds, footer, depth layers |
| **Charcoal Soil** | `#1C1C1E` | Near-black — primary text on light backgrounds, hero overlays |
| **Cream White** | `#F9F6EF` | Off-white — light section backgrounds, warm neutral base |
| **Pure White** | `#FFFFFF` | Cards, modals, clean UI surfaces |

### Extended Design System Palette (complementary)

| Color | Hex | Purpose |
|---|---|---|
| **Amber Glow** | `#E8A000` | Darker gold — pressed states, shadows on gold |
| **Sage Mist** | `#D4E8C2` | Light green tint — section backgrounds, testimonial cards |
| **Sun Streak** | `#FFF3B0` | Pale yellow — subtle gradient backgrounds, light accents |
| **Earthy Bark** | `#4A3728` | Warm brown — earthy supporting neutral |
| **Midnight Turf** | `#0D2B05` | Very dark green — hero/footer overlays |

---

## 🔤 TYPOGRAPHY SYSTEM

Choose fonts that convey **strength, heritage, and professionalism** — avoid generic or overused choices. The pairing should feel like a premium outdoor/craft brand, not a tech startup.

### Primary Display Font — Headings & Hero Text
**`Playfair Display`** (Google Fonts)
- Weight: 700 Bold / 900 Black
- Usage: Hero headline, section titles, large callout quotes
- Character: Elegant, authoritative serifs — communicates decades of experience and trust
- Style: Use in uppercase tracking for major section headers

### Secondary Heading Font — Subheadings & Navigation
**`Bebas Neue`** (Google Fonts)
- Weight: 400 Regular (it's a display font — naturally bold)
- Usage: Navigation links, card titles, service category labels, stat callouts
- Character: Bold condensed sans-serif — strong, no-nonsense, industrial confidence
- Style: Uppercase always; generous letter-spacing at `0.08em`–`0.12em`

### Body Copy Font — Paragraphs & UI Text
**`DM Sans`** (Google Fonts)
- Weight: 300 Light / 400 Regular / 500 Medium
- Usage: Body text, descriptions, form labels, footer copy
- Character: Clean, modern, highly legible — warm without being casual
- Style: 16px–18px base, 1.7 line-height for comfortable reading

### Accent / Quote Font — Testimonials & Pull Quotes
**`Lora`** (Google Fonts — Italic variant)
- Weight: 400 Regular Italic
- Usage: Customer review quotes, taglines, mission statement
- Character: Literary, trustworthy serif italic — adds warmth and authenticity

### Font Scale (Desktop)

| Element | Font | Size | Weight |
|---|---|---|---|
| Hero H1 | Playfair Display | 72–96px | 900 Black |
| Section Title H2 | Playfair Display | 48–56px | 700 Bold |
| Card / Sub Title H3 | Bebas Neue | 28–34px | 400 |
| Nav Links | Bebas Neue | 15px | 400 |
| Body Paragraph | DM Sans | 17px | 400 |
| Captions / Labels | DM Sans | 13px | 500 |
| Quotes | Lora | 20px | 400 Italic |
| CTA Button Text | Bebas Neue | 18px | 400 |

---

## 🖥️ DESIGN AESTHETIC & STYLE DIRECTION

### Concept: **"Precision Craft meets Florida Sun"**

The aesthetic direction is **Refined Naturalism with Structural Confidence** — think of a luxury outdoor lifestyle brand that works with the earth. Bold organic textures (grass, soil, aerial photography) meet sharp typographic structure. The feeling is: *premium service, rooted in the land, trusted by families for generations.*

### Visual Language
- **Diagonal geometry** inspired by the logo's angular T letterform — use diagonal section dividers, diagonal image masks, angled content blocks
- **Overlapping layers** — hero text floating over imagery with semi-transparent color overlays
- **Texture** — subtle grain overlay on solid-color backgrounds; photo sections with a slight vignette
- **Generous whitespace** on light sections; **dramatic density** on dark green sections
- **Golden accents** used sparingly and precisely — like real gold, it means more when restrained

### Layout Principles
- Full-bleed hero with parallax depth
- Asymmetric content grids (60/40 splits, not equal columns)
- Floating stat cards that break grid boundaries
- Image cards with diagonal-cut bottom edges (CSS clip-path)
- Section transitions using diagonal SVG dividers in brand green/gold

---

## 🌐 SITE ARCHITECTURE — ALL PAGES

### Page 1: HOME (`/`)
**Purpose:** Convert first-time visitors into leads; establish credibility immediately.

**Sections (top to bottom):**

#### 1.1 — Sticky Navigation Bar
- Logo (left): TURFection T mark + full wordmark
- Nav links (center, Bebas Neue): HOME · SERVICES · ABOUT · GALLERY · REVIEWS · CONTACT
- CTA Button (right): **"GET A FREE QUOTE"** — gold fill, dark text, hover: dark green fill + white text, with a 0.2s ease transition
- Behavior: Transparent on hero load → solid `#1A4A0F` dark green background on scroll (with smooth transition + drop shadow)
- Mobile: Hamburger menu with full-screen dark green slide-in overlay, links stacked centered

#### 1.2 — Hero Section (Full Viewport Height)
- **Background:** Full-bleed aerial/ground-level video loop OR high-quality photograph of a pristinely mowed Florida lawn with morning sunlight (golden hour feel)
- **Overlay:** `#0D2B05` at 55% opacity — dark green gradient fading from bottom
- **Content (centered, left-aligned on desktop):**
  - Eyebrow tag: `FORT MEADE · POLK COUNTY · SINCE 1996` (Bebas Neue, gold, letter-spaced)
  - H1: `"Central Florida's Most Trusted Lawn Care."` (Playfair Display Black, white, 3-line max)
  - Subheadline: `"Family-owned, licensed, insured — serving residential and commercial clients for nearly 30 years."` (DM Sans, cream white, 18px)
  - Primary CTA: **"Request a Free Quote"** — large gold button, rounded corners (8px), Bebas Neue, dark text
  - Secondary CTA: **"View Our Services ↓"** — ghost button, white border, white text
- **Animation:** H1 fades + slides up on load (0.6s ease-out); subheadline follows at 0.9s; buttons at 1.2s — staggered cascade
- **Scroll indicator:** Animated bouncing arrow in gold at bottom center

#### 1.3 — Trust Bar (Full Width)
- Dark green background (`#1A4A0F`), no padding excess
- 4 trust signals in a horizontal row with gold icon + stat + label:
  - 🌿 **29 Years** · In Business Since 1996
  - ✅ **Licensed & Insured** · Fully Certified
  - 🏡 **Residential + Commercial** · All Property Types
  - 👨‍👩‍👦 **Family Owned** · The Lott Family
- **Animation:** Count-up number animation triggers when section scrolls into view (e.g., 0 → 29)

#### 1.4 — Services Overview (Light Background `#F9F6EF`)
- Section title: `"Everything Your Property Needs"` (Playfair Display, charcoal)
- Subtitle: `"From routine maintenance to full-scale landscaping — we do it right."` (DM Sans)
- **6-card grid (3×2 on desktop, 1×col on mobile):**
  Each card:
  - Diagonal-bottom clip-path edge
  - Full-bleed illustrative icon or micro-photo background
  - Gold overlay on hover (0.3s transition)
  - Service name (Bebas Neue, white)
  - 1-line description (DM Sans, light)
  - Subtle "→" arrow
  - Services: Lawn Maintenance · Sod Installation · Fertilization & Weed Control · Aeration · Commercial Landscaping · Pest & Grub Treatment
- **Animation:** Cards stagger-fade in from bottom as user scrolls into section (0.1s delay between each card)

#### 1.5 — About / Legacy Section (Split Layout)
- Left 55%: Full-bleed photo of the team or a beautifully maintained lawn
- Right 45%: Content on cream white background
  - Eyebrow: `"OUR STORY"` (Bebas Neue, gold)
  - H2: `"A Family Built on the Foundation of Your Lawn."` (Playfair Display)
  - Body: Brief history — founded 1996, incorporated 2001, three-generation Lott family leadership, Fort Meade roots
  - Pull quote (Lora italic): `"People will always remember how you made them feel."` — Dru K. Lott, CEO
  - CTA: `"Meet the Team →"` text link in gold
- **Animation:** Image slides in from left; content block fades in from right on scroll trigger

#### 1.6 — Featured Reviews (Dark Green Background `#1A4A0F`)
- Section title: `"Trusted by Families for Decades"` (Playfair Display, white)
- 3-column review card layout (2 columns on tablet, 1 on mobile)
- Each card: Cream white background, rounded corners (12px), drop shadow
  - ⭐⭐⭐⭐⭐ gold star row
  - Quote in Lora italic (charcoal)
  - Reviewer name (DM Sans Medium, green)
  - Tenure note: `"Client for 20+ years"` where applicable
- Featured reviews: Sherri Pear (20+ years), Natalie Wright (30-year retirement community)
- Below cards: Google rating badge — `⭐ 4.2 / 5 on Google Maps` with link
- **Animation:** Cards fan in from center with subtle 3D perspective tilt on scroll entry

#### 1.7 — Service Area / Location Section
- Diagonal divider (gold SVG wave) between this and previous section
- Full-bleed embedded Google Map (Fort Meade, FL area) with custom dark green map styling
- Overlaid content card (white, floating, left-positioned):
  - H3: `"Serving Fort Meade & All of Polk County"` (Bebas Neue)
  - Body: Short paragraph — Central Florida service area
  - Phone: `(863) 285-9787` — large, clickable `tel:` link in gold
  - Hours: Mon–Fri · 7:00 AM – 3:00 PM

#### 1.8 — CTA Banner (Full Width)
- Background: `#F5B800` gold — full bleed
- H2: `"Your Lawn Deserves the Best."` (Playfair Display, `#1A4A0F` dark green)
- Subtext: `"Join hundreds of satisfied homeowners and communities across Polk County."` (DM Sans)
- CTA Button: Dark green fill, white text, Bebas Neue — `"GET YOUR FREE QUOTE TODAY"`
- **Animation:** Background draws in from left edge on scroll

#### 1.9 — Footer
- Dark charcoal `#1C1C1E` background
- 4 columns:
  1. Logo + tagline + short brand description
  2. Quick Links (nav duplicated)
  3. Contact Info (address, phones, fax, hours)
  4. Social Links (Facebook, LinkedIn, Nextdoor, Google Maps) — icon buttons in gold on hover
- Bottom bar: copyright + `"Licensed & Insured · Fort Meade, FL · Since 1996"`

---

### Page 2: SERVICES (`/services`)
**Purpose:** Detailed breakdown of all services with conversion focus.

**Sections:**
- **Page Hero:** Dark green banner with diagonal gold accent line, H1 `"Professional Lawn & Landscape Services"`, breadcrumb navigation
- **Services Grid:** Expanded 6-service layout, each card links to an anchor section below
- **Individual Service Sections (anchored):** For each of the 6 core services:
  - Large image (left or right alternating)
  - Service name + description
  - Bullet list of what's included
  - `"Request This Service"` CTA
  - Subtle background color alternation (white / sage mist `#D4E8C2`)
- **Why Choose TURFection:** 3-column icon grid (Trained Professionals / Licensed & Insured / Family-Owned) with animated entrance
- **Bottom CTA Banner:** Same gold banner as homepage

---

### Page 3: ABOUT (`/about`)
**Purpose:** Build deep trust; humanize the brand; emphasize heritage.

**Sections:**
- **Hero:** Full-bleed team photo or Fort Meade landscape; overlaid title `"Almost 30 Years of Lawn Care Excellence"`
- **Our Story Timeline:** Vertical animated timeline on a white background
  - 1996 — Business Founded (October 31)
  - 2000 — BBB File Opened
  - 2001 — Formally Incorporated in Florida
  - 2001–Present — Growth, community contracts, retirement communities
  - 2025 — Annual Report filed; open for new contracts
  - Each milestone: pulsing gold dot, date in Bebas Neue, description in DM Sans
  - **Animation:** Dots draw in + descriptions slide right as user scrolls
- **Meet the Team:** 3 profile cards — Dru K. Lott (CEO), Candice Lott (President), Reese A. Lott (COO)
  - Photo placeholder, name, title, short bio
  - Subtle gold border on hover
- **Our Values:** 3-column layout — Reliability · Honesty · Family — each with Playfair Display heading + DM Sans body
- **Community Section:** Reference to retirement community contracts, non-resident homeowner service, long-term client relationships

---

### Page 4: GALLERY (`/gallery`)
**Purpose:** Show the quality of work visually; build confidence.

**Layout:**
- Masonry photo grid — 3 columns desktop, 2 tablet, 1 mobile
- Filterable by category: All · Residential · Commercial · Before & After · Sod Installation
- Filter buttons: Bebas Neue, gold underline on active state
- Each photo: Hover reveals overlay with project type + location label
- Lightbox: Click to expand, keyboard-navigable
- **Animation:** Grid items fade and scale in (0.05s stagger) on page load; filter transitions use fade-and-reflow animation

---

### Page 5: REVIEWS (`/reviews`)
**Purpose:** Social proof aggregation — all Google reviews displayed + review CTA.

**Sections:**
- **Hero Banner:** Dark green, `"What Our Clients Are Saying"` in Playfair Display white
- **Rating Summary Card:** Centered large card — star rating graphic, `4.2 / 5`, `"Based on Google Reviews"`, link to Google Maps
- **All 6 Google Reviews:** Full-width card grid — each review formatted with:
  - Reviewer name + avatar initial circle (gold background)
  - Star rating (gold stars)
  - Date posted
  - Full review text in Lora italic
  - Local Guide badge where applicable
- **Leave a Review CTA:** `"Had a great experience? Tell others."` — button linking to Google Maps review
- **Testimonial callout:** Full-width dark green quote block — Natalie Wright's 30-year review highlighted

---

### Page 6: CONTACT (`/contact`)
**Purpose:** Lead capture and direct communication.

**Layout:** Two-column (60/40 on desktop)

**Left Column — Contact Form:**
- Section title: `"Request a Free Quote"` (Playfair Display)
- Fields:
  - Full Name *
  - Phone Number * (with Florida area code hint)
  - Email Address *
  - Service Type (dropdown): Lawn Maintenance / Sod Installation / Commercial Landscaping / Fertilization & Weed Control / Aeration / Pest Treatment / Other
  - Property Type (radio): Residential / Commercial
  - Message / Special Instructions (textarea)
  - Submit Button: Full-width gold button, Bebas Neue `"SEND MY REQUEST"`, dark green on hover
- Form field styling: Bottom-border only (no box), focus state turns gold underline
- Micro-animation: Checkmark icon confirms successful submission

**Right Column — Contact Info:**
- TURFection logo mark (large, gold)
- Phone: `(863) 285-9787` and `(727) 688-8008`
- Fax: `(863) 285-8799`
- Address: `2440 Patty Ln, Fort Meade, FL 33841`
- Hours: Mon–Fri · 7:00 AM – 3:00 PM · Sat–Sun Closed
- Social icons row: Facebook · LinkedIn · Nextdoor · Google Maps
- Embedded Google Map (right column bottom half)

---

## 🎞️ ANIMATION SYSTEM — GLOBAL RULES

### Page Load Animations
- Navigation: Slides down from top at 0.3s ease-out
- Hero H1: Fade + translate-Y(-20px) → 0 at 0.6s
- Hero subhead: Same, delayed 0.3s
- Hero CTAs: Same, delayed 0.5s
- Trust bar items: Count-up numbers on first viewport entry

### Scroll-Triggered Animations
- All section titles: Fade-in + slide-up (translate-Y 30px → 0), triggered at 20% viewport entry
- Cards/grid items: Stagger fade-in with 80ms delay between items
- Timeline dots: Sequential pulse draw on scroll
- Images: Subtle scale from 1.03 → 1.0 as they enter view (Ken Burns feel)
- CTA banners: Background color wipe from left edge

### Hover Micro-Interactions
- Nav links: Gold underline grows from left on hover (width 0 → 100%, 0.2s)
- Service cards: Lift shadow + gold overlay fade (translateY -6px + box-shadow deepens)
- CTA buttons: Background fills from bottom (clip-path or pseudo-element wipe)
- Review cards: Subtle border-left gold highlight appears
- Social icons: Color swap to gold + slight scale-up (1.15)
- Footer links: Gold color transition, 0.15s ease

### Transition Principles
- All transitions: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out-quart) — no linear, no harsh ease-in
- No animation duration over 0.7s for UI interactions
- Page transitions: Diagonal green wipe across viewport (like the T-logo blade) between route changes

---

## 📐 LAYOUT & SPACING SYSTEM

### Grid
- Desktop: 12-column grid, 1280px max-width container, 24px gutters
- Tablet: 8-column grid, 768px, 16px gutters
- Mobile: 4-column grid, 100% fluid, 16px gutters

### Spacing Scale (4px base)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128px`

### Border Radius
- Cards: `12px`
- Buttons: `8px`
- Tags/badges: `4px`
- Circular elements (avatars): `50%`

### Section Padding
- Desktop: `96px` top/bottom
- Tablet: `64px` top/bottom
- Mobile: `48px` top/bottom

---

## 🧩 COMPONENT LIBRARY

### Buttons
```
PRIMARY: bg #F5B800, text #1C1C1E, hover bg #1A4A0F + text white
SECONDARY (Ghost): border 2px #F5B800, text #F5B800, hover fill #F5B800 + text #1C1C1E
DARK: bg #1A4A0F, text white, hover bg #2E7D1F
OUTLINE LIGHT: border 2px white, text white (for dark section use)
```
All buttons: `font-family: 'Bebas Neue'`, `font-size: 18px`, `letter-spacing: 0.1em`, `padding: 16px 40px`, `border-radius: 8px`

### Cards
- White background, `12px` radius, `box-shadow: 0 4px 24px rgba(0,0,0,0.08)`
- Hover state: `box-shadow: 0 12px 40px rgba(0,0,0,0.14)`, `translateY(-6px)`
- Service cards: diagonal bottom clip, 240px tall image zone, gold category label

### Icons
- Style: **Outline** stroke icons (not filled), 24px base size
- Color: Gold `#F5B800` on dark backgrounds; `#2E7D1F` green on light backgrounds
- Use Lucide Icons or Phosphor Icons — consistent visual weight

### Section Dividers
- SVG diagonal cuts between sections — angled 3–5 degrees
- Colors: `#1A4A0F` → `#F9F6EF` (dark-to-light), `#F5B800` → `#1A4A0F` (gold-to-dark)
- No straight horizontal rules — always diagonal, inspired by the T-logo's blade cut

### Form Elements
- Input height: `52px`
- Bottom border only: `2px solid #D0D0D0`
- Focus: `2px solid #F5B800` (gold underline glow effect)
- Label: Floats above on focus (animated label pattern)
- Error state: `#CC0000` red underline + small error message below

---

## 📱 RESPONSIVE BREAKPOINTS

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile S | 320px | Minimum supported |
| Mobile L | 480px | Most common mobile |
| Tablet | 768px | 2-column layouts begin |
| Desktop S | 1024px | 3-column grid |
| Desktop M | 1280px | Standard — primary design target |
| Desktop L | 1440px | Max-width container centered |
| Ultrawide | 1920px | Container stays at 1440, background fills |

---

## ♿ ACCESSIBILITY REQUIREMENTS

- **Color Contrast:** All text must meet WCAG AA minimum (4.5:1 for body, 3:1 for large text)
  - Gold `#F5B800` on dark green `#1A4A0F` — verify passes (use white text on gold buttons instead if needed)
- **Focus States:** Visible gold outline ring (`outline: 3px solid #F5B800; outline-offset: 3px`) on all interactive elements
- **Alt Text:** All images must have descriptive alt attributes
- **Skip Navigation:** Hidden skip-to-main-content link at top of every page
- **Form Labels:** All inputs have associated `<label>` elements (not just placeholder)
- **Animation Respect:** All animations must be paused when `prefers-reduced-motion: reduce` is detected
- **Keyboard Navigation:** Full site navigable by keyboard; focus order logical

---

## ⚡ PERFORMANCE GUIDELINES

- **Image optimization:** WebP format, lazy loading (`loading="lazy"`) on all below-fold images
- **Font loading:** Use `font-display: swap` on all custom fonts; preload Playfair Display and Bebas Neue
- **Animation performance:** Use `transform` and `opacity` only (no layout-triggering properties like width/height)
- **Video:** Hero video must have `autoplay muted loop playsinline`; provide static image fallback
- **Target:** Lighthouse Performance score ≥ 90

---

## 🏗️ TECHNICAL STACK RECOMMENDATION

- **Framework:** Next.js (React) or plain HTML/CSS/JS
- **Animation Library:** GSAP (GreenSock) for scroll triggers and timeline animations; CSS transitions for micro-interactions
- **CSS:** CSS custom properties (variables) for the full design system; CSS Grid + Flexbox layout
- **Maps:** Google Maps Embed API (styled with dark green theme)
- **Icons:** Lucide React or Phosphor Icons
- **Fonts:** Google Fonts (Playfair Display, Bebas Neue, DM Sans, Lora) — self-host for performance if possible

---

## 📋 DESIGN DELIVERABLES CHECKLIST

### Stitch AI should deliver:
- [ ] Full desktop designs for all 6 pages (1440px artboard)
- [ ] Mobile designs for all 6 pages (375px artboard)
- [ ] Tablet designs for key pages — Home, Services, Contact (768px)
- [ ] Component library / design system (buttons, cards, forms, typography scale, color swatches)
- [ ] Animation spec document (timing curves, delays, trigger points)
- [ ] Navigation states (default / scrolled / mobile open)
- [ ] Hover states for all interactive components
- [ ] Empty, filled, and error states for all form fields
- [ ] Responsive grid annotations
- [ ] Developer handoff file (Figma with auto-layout and CSS variable tokens)

---

## 🎯 DESIGN SUCCESS CRITERIA

The design is successful if it:

1. **Communicates ~30 years of trust** within 5 seconds of viewing the homepage
2. **Feels premium and local** — not a template, not generic, not corporate
3. **Drives quote requests** — the CTA is unmissable at every scroll depth
4. **Reflects the logo DNA** — the gold/green palette and diagonal geometry should feel like extensions of the T mark
5. **Works beautifully on mobile** — majority of local service searches happen on phones
6. **Loads fast** — lawn care clients are practical people; they won't wait for bloated animations
7. **Earns trust from senior homeowners** — the largest customer segment; design must be legible and not overly trendy

---

*Business: TURFection Lawn Care Services of Polk County, Inc. · Fort Meade, FL 33841 · (863) 285-9787 · Since 1996*
*Logo Colors: Gold `#F5B800` · Forest Green `#2E7D1F` · White `#FFFFFF`*
*Prompt compiled: May 2026*
