# Pixel Lift Homepage Test Report

## Build

- `npm run build` completes successfully.
- Output is written to `dist/`.
- The output contains the homepage, stylesheet, JavaScript, Cloudflare `_headers`, favicon, and all four project placeholder SVGs.

## Responsive layout

Tested in Chromium at:

- Desktop: 1440 × 1000
- Tablet: 768 × 1024
- Mobile: 375 × 812

Results:

- No horizontal overflow at any tested viewport.
- All tested pages contain one `h1`.
- No browser console errors or page errors were detected.

## Interactions

- Sticky navigation changes appearance after scrolling.
- Mobile navigation opens and locks page scrolling.
- Focus moves into the mobile menu when it opens.
- Keyboard focus cycles within the open menu.
- Escape closes the menu and restores focus to the menu button.
- Previous and next testimonial controls change the active testimonial.
- Placeholder social links are clearly marked and intentionally disabled until approved URLs are supplied.

## Accessibility review

- Semantic landmarks and section headings are present.
- A skip link is included.
- All project images have alternative text.
- All buttons have accessible labels.
- Navigation state uses `aria-expanded` and `aria-controls`.
- The testimonial area uses a polite live region.
- Industry marquee content has a screen-reader-only static list.
- Important text combinations meet WCAG contrast targets; muted small text was adjusted above the normal-text threshold.
- `prefers-reduced-motion` removes nonessential animation and reveals all content immediately.

## Deployment

Cloudflare Pages settings:

- Framework preset: None
- Build command: `npm run build`
- Output directory: `dist`

The included `_headers` file adds basic security headers and asset caching rules.
