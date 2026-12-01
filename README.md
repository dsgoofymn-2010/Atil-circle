# ATIL CIRCLE

A single-page café website for ATIL CIRCLE in Sholinganallur, Chennai. Vite + React + TypeScript, modular CSS, no Tailwind. Editorial luxury-hospitality design built around the client's own photography, which is reproduced without modification.

> A little moment. A lasting experience.

Single page with anchored navigation, no router. Sections in order: Home, Our Story, Menu, Experience, Gallery, Contact.

Stack: Node 20+, Vite 8.4, React 19.3, TypeScript 7.0. Zero runtime dependencies beyond React and React DOM; no image-processing library anywhere in the project.

---

## What's inside

- **Responsive editorial layout.** Slim fixed header (transparent at top, ivory with a hairline on scroll, no blur). Full-screen mobile menu with focus trap, Escape, scroll lock and staggered reveal. Asymmetric sections on a 12-column grid, tracked small-caps labels, numbered markers, gold hairlines. No text over the facade photograph.
- **Verified menu.** Six categories in order: Coffee & Beverages, Specials, Smoothies, Refreshers, Food, Desserts. Confirmed items and ₹ prices come straight from `src/content.ts`. Coffee & Beverages, Food and Desserts carry a marked `[EDIT: add item and price]` row; no prices are invented. The "The Menu, as Served" poster is shown whole and links to the original file. Sticky category nav on desktop, dropdown jump on mobile.
- **Gallery.** Every supplied photograph in responsive masonry at native ratio, no cropping or frames. Accessible `<dialog>` lightbox: keyboard arrows, Escape, focus return, mobile swipe, originals.
- **Contact.** Café name, address, phone (`tel:` link), opening hours, Instagram, Get Directions, embedded Google Maps with a graceful fallback, and a `LocalBusiness` / `CafeOrCoffeeShop` JSON-LD block with only verified fields.
- **Calm motion.** Restrained CSS + `IntersectionObserver` reveals, `prefers-reduced-motion` honored. No excessive parallax, loops, bounces, loaders, or image pixel movement.
- **Accessibility.** Semantic landmarks, skip link, visible focus rings, correct `width`/`height` + `alt`, lazy loading, keyboard-operable nav, dialogs and gallery, WCAG AA contrast. Last measured Lighthouse accessibility 100 on the preview build.
- **SEO.** Unique title and meta, canonical, Open Graph + Twitter, facade original as `og:image`, favicon, `robots.txt`, `sitemap.xml`, typed structured data.
- **Resilience.** `ErrorBoundary`, image `onError` fallback, map fallback, no invented content.
- **Content-driven.** All copy, menu data, contact details and image metadata live in typed data, not JSX.

---

## Photography and image integrity

This is a hard requirement and is enforced by scripts, not convention.

- **13 supplied PNG originals**, copied **byte-for-byte** to `public/assets/originals/` with exact filenames, including accents (`é`) and spaces. Files are set read-only. Sources are URL-encoded for `src`. A pristine copy also sits in project root for `npm run manifest`. Full record in `LICENSES.md`.
- **No modification.** No resizing, recompression, format conversion, filters, overlays, cropping, `object-fit: cover`, AI recreation, stock substitution, or optimization libraries. The `sharp`, `jimp`, `imagemin`, `squoosh` and `pngjs` packages are not installed. Photos render at native ratio and are never upscaled.
- **`.gitattributes`** marks `*.png`, fonts and other binaries `binary`; source uses LF. No line-ending or filter can alter an image across machines.
- **`image-manifest.json`** records filename, width, height, aspect ratio, byte length and SHA-256 (uppercase) for every original.
- **`scripts/verify-images.mjs`** recomputes byte length + SHA-256 against the manifest and **fails the build** on any mismatch, missing file, or unexpected file. It runs in `postbuild`.
- **`scripts/verify-served.mjs`** fetches every original from a running preview server and checks the served bytes against the manifest (`npm run verify:served`).
- **`scripts/generate-manifest.mjs`** regenerates `image-manifest.json` from the root PNGs (`npm run manifest`).
- **`SafeImage`** is the only image component: a plain `<img>`, mandatory `width`, `height`, `alt`, `decoding="async"`, `fetchpriority`, `loading`; hero `eager` + `fetchpriority="high"`, everything else lazy; `onError` swaps in a cream fallback retaining alt text. No `<img>` anywhere else.
- **Caching.** `public/_headers` and `vercel.json` set `Cache-Control: public, max-age=31536000, immutable` for `/assets/originals/*` (and `/fonts/*`); the Vite dev/preview servers set it too. Long-cache works because originals never change.

---

## Content

- **`src/content.ts`** is the single typed source for all copy, nav, menu data, image assets + metadata, contact details, UI strings and flags. Nothing is hardcoded in JSX.
- **Placeholders are honest.** Unknown values are written `[EDIT: ...]`, visibly tagged `edit` in development (`Editable`), always rendered in production, and never dressed up as final. No invented founders, dates, awards, sourcing, testimonials, statistics, prices, addresses, hours, or socials.
- **Contact details are verified:** address `1-4, Kumarasamy Nagar Main Road, Sholinganallur, Chennai, Tamil Nadu 600119, India`; phone `+91 75488 01276`; hours Monday to Sunday, 11:00 AM to 10:00 PM; Instagram `@atilcircle`, `https://www.instagram.com/atilcircle/`. The map query and directions link are built from the address. `phoneHref` uses `tel:+917548801276`.
- **Embedded map** uses a keyless Google `output=embed` iframe lazily loaded near viewport, with `is-loaded` state, `loading` status, and a fallback plus external link if it can't load. No API key in the repo.

---

## Design system

- **Type.** Cormorant Garamond (headings) + Manrope (body), self-hosted Latin WOFF2 subsets in `public/fonts/`, `font-display: swap`, no runtime Google Fonts. Fluid `clamp()`, body 16 to 18px, line-height 1.7, tracked small-caps labels, 8px spacing base.
- **Palette.** Ivory `#F5F0E7`, cream `#E9DFCE`, espresso `#38251D`, charcoal `#211C18`, olive `#77764B`, gold `#B99A62`, white sparingly. Gold 1px hairlines. Understated text/outline buttons. `src/styles/tokens.css` also defines derived ink, muted, hairline, `--ease` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--shell`, `--gutter`, `--section-y`, `--header-h`, `--fs-*`.
- **Layout.** 12-column grid, asymmetric editorial compositions, deliberate negative space, desktop section padding 120 to 200px, mobile 72 to 96px, `scroll-margin-top`, smooth scroll.
- **Motion.** 600 to 900ms reveals; opacity / small translate only. `prefers-reduced-motion` collapses motion and shows everything.

---

## Project structure

```
index.html                 SEO/OG/JSON-LD shell (Vite-injected)
vite.config.ts             React + SEO/head injection + robots/sitemap + dev/preview cache + JSON-LD
src/
  App.tsx                  landmarks, skip link, anchored sections, error boundary
  main.tsx
  content.ts               typed site content, menu, assets, contact, placeholders
  components/              Header Hero StorySplit Menu MenuSection MenuList MenuNav Experience
                           ExperienceBlock Gallery Lightbox Contact MapEmbed Footer Reveal
                           SectionLabel Editable SafeImage ErrorBoundary Icons
  styles/                  modular CSS: tokens base fonts header hero story menu experience
                           gallery dialogs contact footer index
  hooks/                   useActiveSection, useBodyScrollLock
  utils/                   trapTabKey
public/
  assets/originals/        13 read-only byte-for-byte PNGs (exact names)
  fonts/                   self-hosted WOFF2 (OFL)
  favicon.svg  site.webmanifest  _headers
scripts/                   generate-manifest.mjs verify-images.mjs verify-served.mjs
image-manifest.json        SHA-256 + dimensions + byte sizes for all originals
.gitattributes             binary-safe images/fonts, LF source
.gitignore                 excludes node_modules, dist, .env*, .taste-skill, logs
.env.example               VITE_SITE_URL
vercel.json                cache + security headers (Vercel)
```

(There is no `public/robots.txt`; `robots.txt` and `sitemap.xml` are emitted into `dist`.)

---

## Getting started

```bash
npm install          # Node 20+
npm run dev          # http://localhost:5173
npm run build        # tsc --noEmit + vite build + image-hash verification
npm run preview      # http://localhost:4173
npm run verify:served  # against the running preview server
```

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to the real public origin (no trailing slash) before a production build. It feeds canonical, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`. Current fallback is the reserved `https://atilcircle.example`; replace it.

---

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server, port 5173, originals cache header |
| `npm run build` | `tsc --noEmit`, `vite build`, then `postbuild` image verification |
| `npm run postbuild` | `npm run verify:images` |
| `npm run verify:images` | SHA-256 + byte check of every original against `image-manifest.json`; fails on any change |
| `npm run verify:served` | byte check of served originals against the manifest (preview server must run) |
| `npm run manifest` | regenerate `image-manifest.json` from root PNGs |
| `npm run preview` | serve `dist`, port 4173, originals cache header |
| `npm run typecheck` | `tsc --noEmit` |

On `npm run build`, the process exits non-zero if any original's bytes, name, count, or hash changes, and it refuses unexpected files in `public/assets/originals` (and in `dist`).

---

## Deployment

Static `dist`. No server rendering, no API keys.

- Set `VITE_SITE_URL` to the production origin and rebuild.
- Deploy `public/_headers` semantics: `vercel.json` ships the same cache + security headers for Vercel; `public/_headers` for Netlify/Cloudflare-style hosts. `/assets/originals/*` and `/fonts/*` immutable; `/index.html` `max-age=0, must-revalidate`; `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`. PNGs served `image/png`, byte-identical.
- Ensure `dist/robots.txt`, `dist/sitemap.xml`, originals and fonts are served at root paths.
- The embedded Google Maps iframe requires outbound access to `google.com` at view time; it fails gracefully otherwise.

---

## Before launch

Remaining `[EDIT: ...]` markers (all in `src/content.ts`, tagged in dev, never silently removed):

1. `[EDIT: add item and price]` in Coffee & Beverages
2. `[EDIT: add item and price]` in Food
3. `[EDIT: add item and price]` in Desserts

(The earlier contact placeholders are resolved with verified values.)

- **`VITE_SITE_URL`**: set the real domain; fallback `https://atilcircle.example` is reserved.
- **Favicon**: `public/favicon.svg` is a temporary typographic mark, not the official logo. Replace when supplied (see `LICENSES.md`).
- **`Get Directions`** opens Google Maps directions to the address; swap in a pinned place link if preferred.
- **No fabricated facts.** Menu item/price gaps stay marked until confirmed.

---

## Fonts and licences

- Cormorant Garamond, Christian Thalmann, SIL OFL 1.1. Self-hosted Latin subset, `cormorant-garamond-latin.woff2`, `cormorant-garamond-italic-latin.woff2`.
- Manrope, Mikhail Sharanda, SIL OFL 1.1. Self-hosted Latin subset, `manrope-latin.woff2`.
- No runtime request to Google Fonts. Photography is the client's own; all rights remain with the client. See `LICENSES.md`.

---

## Verification

On the current build, `npm run build` completes with no errors or warnings; `npm run verify:images` reports 13/13 `MATCH`; `npm run verify:served` reports 13/13 against the preview server; desktop, mobile, keyboard, focus-trap, lightbox, map and no-overflow checks pass; no console errors or failed requests; Lighthouse accessibility 100, SEO 100, best practices 100. Record claims here only after re-running.
