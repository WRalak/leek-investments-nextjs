# Leek Investments Ltd — website

Marketing site for Leek Investments Ltd, an EPRA-licensed petroleum wholesaler and exporter based in Mombasa, Kenya.

Built with **Next.js (App Router) + TypeScript**, **GSAP ScrollTrigger** and **Lenis** smooth scrolling, with a WebGL oil-sheen hero.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Page — assembles all sections |
| `app/layout.tsx` | Metadata, SEO/Open Graph, fonts |
| `app/globals.css` | All styles |
| `components/Sections.tsx` | Hero, About, Products, Global reach, Field, Sectors, Process, Safety |
| `components/Motion.tsx` | Smooth scroll, preloader, cursor and all scroll animations |
| `components/HeroShader.tsx` | WebGL iridescent sheen over the hero photo |
| `components/Nav.tsx` | Top bar, live Mombasa clock, mobile menu |
| `components/Contact.tsx` | Quote request builder (prepares an email — no backend) |
| `components/Footer.tsx` | Footer with auto-fitted wordmark |
| `lib/data.ts` | **Edit content here** — company details, products, sectors, safety, map |
| `public/img` | Photos (Pexels stand-ins, WebP) |

## Fonts

- Logo: **Felipa** (self-hosted via `@fontsource/felipa`)
- Text: **Satoshi** — add `Satoshi-Variable.woff2` and `Satoshi-VariableItalic.woff2` from Fontshare to `public/fonts/`. Until then text falls back to Manrope.

## Before launch

- Confirm product list, export terms (FOB/CIF/DAP), currencies and safety commitments with the client.
- Confirm EPRA licence EPRA/PET/6935 is current.
- Replace Pexels stand-in photos with the client's own.

## Deploy

Import this repo in Vercel (framework preset: Next.js). Every push to `main` redeploys.
