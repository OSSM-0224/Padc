# Dr. Patil's Advanced Dental Care — Official Clinic Web Application

A specialist orthodontics, clear aligners, and implant dentistry web application built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Sass/SCSS** for **Dr. Patil's Advanced Dental Care**, led by **Dr. Tanvi Patil** (MDS Orthodontics) and **Dr. Piyush Patil** (MDS, Gold Medalist, Implantologist).

---

## Clinic Locations & Contact Details

### 1. Kharghar Clinic (Main Clinic)
- **Address**: `Dr. Patil's Advanced Dental Care, E/70, HDFC Lane, Sector 12, Kharghar, Panvel, Maharashtra 410210`
- **Phone / WhatsApp**: `+91 98208 20316`
- **Hours**: `Mon–Sat: 10:00 AM – 2:00 PM / 5:30 PM – 9:30 PM`
- **Google Reviews**: [View Verified Patient Reviews on Google](https://www.google.com/maps/search/?api=1&query=Dr.+Patil%27s+Advanced+Dental+Care+Kharghar)

### 2. Kalyan East Clinic (Consultation Clinic)
- **Address**: `Shop No 3, Shiv Durga Apartment, Chinchpada Road (beside Pratik Photo Studio), Kalyan East, Kalyan, Maharashtra 421306`
- **Phone / WhatsApp**: `+91 98208 20316`
- **Hours**: `Mon–Sat: 10:00 AM – 2:00 PM & 5:30 PM – 10:00 PM`

---

## Key Features

- **Specialist Orthodontic & Implant Video Showcases**: Interactive explainer cards and presenter walkthroughs by Dr. Tanvi Patil and Dr. Piyush Patil with synchronized audio controls.
- **Comprehensive Dental Expertise**: Interactive treatment directory covering Root Canal Treatment, Braces & Clear Aligners, Dental Implants, Crowns & Bridges, Tooth Extraction, Teeth Whitening, Complete Dentures, Kids Dentistry, Dental Veneers, and Trauma Surgery.
- **Interactive Before & After Smile Gallery**: Drag-and-compare clinical smile transformation sliders with lightbox case breakdowns.
- **Verified Google Patient Testimonials & Patient FAQ**: Responsive testimonial carousel sourced from real patient reviews and a fully SSR-accessible accordion covering treatment timelines, child checkups, implant care, and staged EMI options.
- **Interactive Dual-Branch Map (Zero API Key Required)**: Powered by Leaflet.js and OpenStreetMap dark tiles with instant branch switching and direct Google Maps directions.
- **Direct Appointment & WhatsApp Integration**: Consultation request modal and pre-filled WhatsApp inquiry links (`+91 98208 20316`) across mobile, tablet, and desktop viewports.
- **Full Technical SEO, Local SEO, Social Cards & AEO**:
  - Dynamic Next.js Metadata API (`<title>`, `<meta name="description">`, canonical URLs, OpenGraph & Twitter cards, geo meta tags).
  - Unified **Schema.org JSON-LD `@graph`** (`Dentist`/`MedicalClinic` for both branches, `Physician` profiles, `MedicalProcedure` services, grounded `Review` entries, `FAQPage` with all 8 Q&As, `SpeakableSpecification`, `WebSite`, `WebPage`, and `BreadcrumbList`).
  - Dynamic endpoints: `/robots.txt` (including AI search/answer crawlers), `/sitemap.xml`, `/manifest.webmanifest`, and `/llms.txt` for answer-engine discovery.

---

## Tech Stack

- **Framework**: Next.js 16 (`App Router`, `output: "standalone"`) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + Sass/SCSS (`sass`)
- **Typography**: `Fraunces` (Editorial Display) & `Instrument Sans` (Clinical Sans)
- **Animations & Carousels**: Motion (`motion/react`) & Embla Carousel (`embla-carousel-react`)
- **Maps**: Leaflet.js (`leaflet`) with OpenStreetMap tiles
- **3D Background**: Three.js / `@react-three/fiber` / `shadergradient`
- **Icons**: Lucide React (`lucide-react`)

---

## Getting Started

### Prerequisites
- **Node.js** (v20+ recommended)
- **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
Runs `scripts/free-port.mjs` via `predev` to clear any stale process on port `3000`, then starts Next.js dev server on `0.0.0.0:3000`:
```bash
npm run dev
```

### 3. Type-Check & Lint
```bash
npm run lint
```

### 4. Build & Start for Production
Generates a standalone Next.js production bundle (`.next/standalone`):
```bash
npm run build
npm start
```

---

## Environment Variables

See `.env.example` for optional runtime variables such as `APP_URL` (used for canonical URLs, OpenGraph metadata, `robots.txt`, `sitemap.xml`, and JSON-LD links).
# Padc
