# Pixel Lift Homepage

An original, dependency-free homepage implementation for Pixel Lift. The layout uses a premium creative-studio direction while avoiding DesignUps source code, copy, branding, artwork, exact colors, exact fonts, and proprietary assets.

## Files

- `index.html` — semantic homepage structure and original copy
- `styles.css` — responsive layout, visual system, and reduced-motion support
- `script.js` — sticky-header state, mobile navigation, reveal effects, featured-project tilt, and testimonial controls
- `assets/*.svg` — original placeholder project art and favicon
- `scripts/build.mjs` — no-dependency static build script
- `_headers` — Cloudflare Pages security and caching headers
- `package.json` — build and local preview commands

## Local preview

```bash
npm run build
npm run preview
```

Open `http://localhost:4173`.

## Cloudflare Pages

Use these settings when deploying this standalone package:

- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root, or this folder if placed inside a larger repository

## Before launch

Replace the four project placeholder SVGs with approved screenshots or images. Replace the placeholder testimonials with verified client quotes and names. Add the correct Pixel Lift LinkedIn and Instagram URLs. Confirm the preferred email address; this build currently uses `dan@pixel-lift.com`.
