# muhammadjon.uz — Personal Portfolio, Printable CV & Live AI/ML Sandbox

Official engineering portfolio, interactive SVG system architecture showcase, trilingual (`EN | UZ | RU`) A4 printable resume (`/cv`), and real-coefficient AI/ML sandbox (`demo.muhammadjon.uz` / `/lab`) for **Muhammadjon Merzaqulov**.

## Architecture & Visual System (v2)

- **Framework:** Next.js 15 (App Router, ISR `revalidate: 3600`, Edge Host Middleware), React 19, TypeScript (`strict: true`)
- **Dual-Theme Design System:**
  - **Dark Mode (Default):** Carbon Graphite (`#0A0D12` canvas, `#121721` specular Bento cards) + Executive Emerald (`#10B981`) & Royal Sapphire (`#3B82F6`)
  - **Light Mode:** Warm Alabaster / Pearl Stone (`#F4F3EE` canvas, `#FFFFFF` tactile cards) + Deep Forest Emerald (`#047857`) & Royal Cobalt (`#1D4ED8`) meeting WCAG AA/AAA contrast
- **Brand Assets:** Official portrait (`public/images/avatar.jpeg`), theme-adaptive transparent geometric logos (`public/images/logo-dark.png` & `public/images/logo-light.png`), custom favicons (`src/app/icon.png`, `src/app/apple-icon.png`), and dynamic `1200×630` OpenGraph card.
- **6-Stage Narrative Flow:**
  1. Asymmetric Split Hero & Live Tashkent (`UTC+5`) Identity Console
  2. Visual-Previewed Flagship Systems (9 Bento Case Studies with native `<dialog>` SVG architecture inspectors) + 11-Module Quantitative ML Benchmark Leaderboard + Collapsible Open-Source Archive
  3. Dedicated Professional Work Experience (MUCTR Tashkent, SAIVO, Profi University)
  4. Academic Formation (Nazarbayev University CS Exchange, PDP University, Mohirdev) & Verified Certifications
  5. Categorized Tech Stack & Live GitHub ISR Telemetry
  6. Direct Contact Console (`:user-invalid`, `aria-live`, honeypot, IP rate limiter, Telegram Bot + Resend + `mailto:` fallback)

## Optional Drop-In Assets

- **Project Screenshots:** Drop `<project-id>.png` (`.webp`/`.jpg`) into `public/images/projects/` (`muctr-portal`, `hemis-faceid-etl`, `attendai`, `sentiment-domain-shift`, `applied-models`, `postgres-dwh-sql`, `powerbi-showcase`, `cloud-crm-docker`, `live-ai-ml-lab`) to automatically replace a card's bespoke UI preview artwork with a live screenshot.
- **Static CV PDF:** Drop `public/cv.pdf` (or `MuhammadjonMerzaqulovCV.pdf` in project root) to reveal an additional direct PDF download button alongside `/cv`'s built-in 1-page A4 print layout.

## Local Development & Verification

```bash
cp .env.example .env.local
npm install
npm run dev

# Full quality suite
npx tsc --noEmit
npm run lint
npm run build
```
