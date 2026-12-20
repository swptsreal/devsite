# sonpt.dev

Personal landing page and hub for free, fast, privacy-first web utilities by **Phạm Thanh Sơn** ([GitHub @swptsreal](https://github.com/swptsreal)).

## Live Tools

- **Image Tools** ([image-tools.sonpt.dev](https://image-tools.sonpt.dev/)) — 26 browser-based image processing and design utilities (AI background removal, 2x/4x upscaling, ID & e-commerce photos, compress, convert, watermark).
- **Useful Tools** ([tools.sonpt.dev](https://tools.sonpt.dev/)) — 37 offline-first developer utilities (PWA, 100% local in the browser: formatters, previews, encoders, generators, regex & diff tools).

## Stack & Features

- **Frontend:** Vite, React 19, Tailwind CSS v4, Motion, `@phosphor-icons/react`
- **Typography:** Self-hosted `Plus Jakarta Sans` & `JetBrains Mono` (`@fontsource`)
- **Bilingual:** Vietnamese (`/`) and English (`/en`) with client switcher and `hreflang` alternates
- **Theme:** Light & Dark modes with `prefers-color-scheme` detection and `localStorage` persistence
- **Static SEO:** Build-time SSR prerendering (`scripts/prerender-seo.mjs`) generating full HTML for `/` and `/en`, JSON-LD `@graph`, Open Graph / Twitter metadata, `sitemap.xml`, and `robots.txt`

## Scripts

```bash
npm install                   # Install dependencies
npm run dev                   # Start local dev server
npm run build                 # Production build + static SEO prerender to dist/
npm run preview               # Preview dist/ locally
npm run test:e2e              # Run Playwright E2E & SEO tests
node scripts/generate-og.mjs  # Regenerate public/og-image.png (1200x630)
```

## Project Structure

```text
src/
  components/    # Navbar, Hero, ToolsShowcase, PrinciplesSection, AboutSection, Footer
  data/          # content.js (VI/EN copy & tools), seo.js (meta & JSON-LD)
  App.jsx        # Locale & theme state
  entry-server.jsx
scripts/
  prerender-seo.mjs  # Static HTML, sitemap.xml, and robots.txt generator
  generate-og.mjs    # 1200x630 OG image generator
tests/e2e/
  landing.spec.js    # Responsive, i18n, theme, and static SEO checks
```

## Deployment

Deploy `dist/` directly to **Cloudflare Pages** (or any static host):

- **Build command:** `npm run build`
- **Build output directory:** `dist`
