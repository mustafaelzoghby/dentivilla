# Dentivilla Dental Clinic

A rebuilt, fully polished bilingual (English LTR / Arabic RTL) web platform for **Dentivilla Dental Clinic — Dr. Mohamed Yasser El-Gebaly** (Nasr City, Cairo, Egypt), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Lucide Icons**.

## Key Fixes & Improvements Over Original Site
- **Fixed Navbar Overflow / Clipping (`1024px–1280px`)**: Compact responsive labels at `lg`, full editorial labels at `xl`, `whitespace-nowrap shrink-0` on every item, and clean mobile drawer below `1024px`.
- **Full Bilingual EN / عربي + RTL Switching**: Live language toggle across every route (including Treatments, Cases, Blogs, Booking Wizard, Status Lookup, Contact, and Privacy Policy) with `Plus Jakarta Sans`, `Playfair Display`, and `Cairo` webfonts.
- **Fixed Address ↔ Google Maps Mismatch**: All map links and embedded map now accurately target **Medical Center 3, 3 Abu Dawood El-Zahery St., off Mostafa El-Nahhas St., Nasr City, Cairo**.
- **Fixed SEO / OpenGraph Metadata**: Production `metadataBase` (`https://dentivilla.com`), dynamic `sitemap.xml`, `robots.txt`, Dentist JSON-LD structured data, and eliminated `http://localhost:3000` leaks.
- **Cleaned Copy & UI Consistency**:
  - Unified doctor spelling (`Dr. Mohamed Yasser El-Gebaly`) everywhere.
  - Eliminated duplicate `| Dentivilla | Dentivilla` title on `/privacy`.
  - Removed duplicate Before & After disclaimer text and dangling footer bullets.
  - Added `whitespace-nowrap` on working hours (`2 PM – 10 PM`) and carousel counter pills (`1 of 3`).
- **Instant Interactive FDI Dental Arch Chart**: Replaced the stalled `"Loading 3D jaw model…"` delay in Step 2 of `/booking` with a crisp, zero-lag interactive upper/lower arch chart (`18–28`, `48–38`) with hover tooltips and quick smile presets.
- **Working End-to-End Booking & Status Flow**: Generates real `DV-XXXXXX` reference codes persisted in `localStorage`, paired with a live `/booking/status` tracker (demo code: `DV-202601` / `01132081093`).
- **Light & Dark Mode**: Clinical luxury ivory/forest-teal/champagne-gold design tokens with full dark mode support.

## Routes
- `/` — Editorial homepage with hero, featured treatments, special offers carousel, philosophy card, interactive Before/After slider, FAQ accordion & visit cards
- `/treatments` & `/treatments/[slug]` — Full 8-treatment catalog & dedicated detail pages
- `/about` — Doctor profile, clinical philosophy & commitments
- `/cases` — Filterable Before/After comparison gallery (drag, touch & keyboard arrows)
- `/blogs` & `/blogs/[slug]` — Searchable, topic-filtered bilingual dental guides
- `/booking` — 5-step online booking wizard with interactive FDI tooth chart
- `/booking/status` — Live reservation lookup by reference code & mobile number
- `/contact` — Accurate Nasr City address, embedded map, WhatsApp links & callback form
- `/privacy` — Data protection & photography consent policy (Egyptian Law No. 151/2020)

## Getting Started

```bash
git clone https://github.com/mustafaelzoghby/dentivilla.git
cd dentivilla
npm install --legacy-peer-deps
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Developer & Contact
- **Name**: Mustafa Mahmoud
- **Portfolio**: https://mustafa-mahmoud.vercel.app/
- **GitHub**: https://github.com/mustafaelzoghby
- **Email**: mustafaelzoghby7@gmail.com
- **WhatsApp / Phone**: +20 109 342 1310
