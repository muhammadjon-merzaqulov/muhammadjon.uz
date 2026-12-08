# muhammadjon.uz — Personal Portfolio, Printable CV & Live AI/ML Sandbox

Official portfolio, interactive system architecture showcase, trilingual (`EN | UZ | RU`) A4 printable resume (`/cv`), and real-coefficient AI/ML sandbox (`demo.muhammadjon.uz` / `/lab`) for **Muhammadjon Merzaqulov**.

## Architecture & Stack

- **Framework:** Next.js 15 (App Router, ISR `revalidate: 3600`, Edge Host Middleware), React 19, TypeScript (`strict: true`)
- **Styling & Motion:** Tailwind CSS v4, Obsidian Bento Design System (Dark default + WCAG AA Light Mode), Framer Motion, Lucide Icons, `next-themes`
- **Modern Web Standards:**
  - Native `<dialog closedby="any">` (`showModal()`, `@starting-style`, `overscroll-behavior: contain` scroll containment) for both the `Cmd+K` Command Palette and interactive SVG Case Study modals.
  - Accessible deferred form validation (`:user-invalid` synchronized with `aria-invalid`, dynamic `aria-describedby`, polite `aria-live` announcer, honeypot, and IP sliding-window rate limiter).
- **Subdomain Routing:** `src/middleware.ts` automatically rewrites `demo.muhammadjon.uz/` to `/lab` so both `muhammadjon.uz` and `demo.muhammadjon.uz` run from a single Vercel deployment.

## Drop-In Assets Convention

- **Portrait Photo (Optional):** Place `avatar.webp`, `avatar.png`, or `avatar.jpg` inside `public/images/`. `getPublicAssets()` detects it automatically on the server; otherwise, a geometric `MM` monogram renders with zero 404 requests.
- **Static CV PDF (Optional):** Place `cv.pdf` inside `public/cv.pdf` (or `MuhammadjonMerzaqulovCV.pdf` in project root) to reveal an extra direct PDF download button alongside the built-in 1-page A4 `@media print` resume at `/cv`.

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Quality & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```
