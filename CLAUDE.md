# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static marketing website for **Adetive** (AI/automation/HubSpot/Meta partner and Odoo ERP consultant in the UAE). Plain HTML/CSS/JS — no build step, no package manager, no framework. Every page is a hand-written, self-contained `.html` file that pulls in one shared stylesheet and two shared scripts.

Note: Adetive is a certified HubSpot Solutions Partner and Meta Business Partner, but is **not** an official Odoo implementation partner — copy referring to Odoo work must say "Odoo ERP Consultant" or similar, never "Odoo Implementation Partner" or "certified Odoo partner".

There is no dev server, test runner, or linter configured. To preview changes, open the `.html` files directly in a browser (or serve the folder with any static file server).

## File map

```
index.html                     Homepage — hero, "how it works" pipeline, solutions, stats, previews, testimonials, CTA
about.html                     About / brand story / partner certifications
odoo-implementation-uae.html   Odoo ERP (on-premise, UAE) — heaviest SEO/AEO page, own inline Three.js orbit variant
case-studies.html              Client case studies
research.html                  Research / insight hub
testimonials.html              Written + video testimonials, Review/AggregateRating schema
robots.txt, sitemap.xml        SEO — sitemap uses extensionless URLs (e.g. `/about`, `/odoo-implementation-uae`), not matching the `.html` filenames
DESIGN_SYSTEM.md               The design system spec — read this before any visual/content change
assets/css/style.css           Full design system: tokens + all component classes, shared by every page
assets/js/main.js              Shared interaction layer: nav, marquee loop, GSAP ScrollTrigger reveals, pipeline scrub, FAQ accordion, video-card swap
assets/js/hero-scene.js        Three.js "Signal Path" hero visualization (homepage canvas only)
assets/img/adetive-logo.png    Wordmark, transparent background — used in every nav/footer `.brand` link
assets/img/favicon*.png, favicon.ico, apple-touch-icon.png   Generated from the logo's gold "A" mark
assets/img/og-image.jpg        1200x630 social share image (logo + signal-path motif on brand navy) — referenced by og:image/twitter:image on every page
```

All CSS/JS/image references in every HTML file use `assets/...` paths — keep new assets under `assets/` and follow the same convention.

## Design system (see `DESIGN_SYSTEM.md` for full detail)

The whole site is built around one concept, **"Signal Path"**: a literal visualized pipeline (Enquiry → AI Agent → CRM → Automation → Deal Won) that recurs at different zoom levels — the homepage hero's Three.js tube-curve, the "How it works" scroll-scrubbed pipeline bar, and the Odoo page's module-orbit variant. When adding motion or 3D elements, stay inside this grammar (nodes = stages, pulses = data, curve/orbit = connection) rather than introducing unrelated visual motifs.

Key constraints future edits should respect:
- **Colors**: CSS custom properties defined once in `style.css` `:root` (`--c-bg`, `--c-gold`, `--c-cyan`, `--c-violet`, etc.). The signature gradient (`gold → gold-2 → cyan-2 → cyan`) is the one brand signature — don't recolor it per-section.
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (labels/eyebrows/tags) — loaded via Google Fonts `<link>` in every `<head>`.
- **Numbered steps (01–05)** are reserved for genuine sequences only (the automation pipeline, the Odoo implementation process) — not used decoratively in card grids elsewhere.
- **Motion** (GSAP + ScrollTrigger): `.reveal` class = fade/rise on scroll (staggered in groups of 4 max); `scrub: true` drives the pipeline fill; stat counters (`.stat .num`) count up once via GSAP tweening, not CSS. `prefers-reduced-motion` must be respected — `hero-scene.js` checks the media query before animating, and the stylesheet forces near-zero durations.
- **Surface material**: every raised surface (nav, buttons, cards, CTA banner, badges/pills, mobile nav dropdown) uses a shared "Liquid Glass" (iOS-style frosted glass) treatment — translucent background + `backdrop-filter: blur(20px) saturate(180%)` + a diagonal sheen gradient + a bright top-edge inset highlight, all driven by `--glass-*` tokens in `style.css` `:root`. See `DESIGN_SYSTEM.md` §6b before adding new panel components or changing translucency values. Hairline dividers (pipeline track, stat dividers, footer border, FAQ rows) are intentionally left flat, not glass.
- Both GSAP and Three.js are loaded from CDN (`cdnjs`) at the end of `<body>`; nothing render-blocking belongs in `<head>` except fonts/CSS.
- No inline event handlers — all interactivity lives in `main.js`/`hero-scene.js`, both are unminified plain JS (no modules/bundler).

## Content/structure conventions across pages

- Every page ships its own unique `<title>`, meta description, canonical URL, and Open Graph tags (including `og:image`/`twitter:image` pointing at `assets/img/og-image.jpg`) in `<head>`. Favicon links (`favicon.ico`, sized PNGs, `apple-touch-icon.png`) are identical on every page.
- The nav/footer brand mark is `<a class="brand"><img class="brand-logo" src="assets/img/adetive-logo.png"></a>` — a single shared pattern, duplicated per page like the rest of the nav/footer (see below).
- JSON-LD schema varies per page and is hand-written inline: `Organization` (index, testimonials), `Service` + `FAQPage` (Odoo page), `Review`/`AggregateRating` (testimonials). Keep FAQ visible copy and FAQ schema in sync manually — there's no dynamic source of truth.
- Nav, footer, and `<script>` includes at the bottom of `<body>` are duplicated per page (copy-paste, not a shared partial/include) — when changing nav links, footer content, or script tags, update every `.html` file individually.
- The Odoo page intentionally front-loads UAE-specific intent phrases ("Odoo on-premise UAE," "Odoo implementation Abu Dhabi") in headings/pills/FAQ copy for SEO/AEO — preserve this pattern if editing that page's copy.

## Future HubSpot CMS migration

This static build is meant to be ported into HubSpot CMS eventually (see `DESIGN_SYSTEM.md` §9): each `<section>` maps to a planned HubL module, `style.css`/`main.js`/`hero-scene.js` become theme-level static assets, and repeatable content (testimonials, case studies, research posts) is meant to move into HubDB tables. Keep class names and the CSS/JS split intact so that migration path stays viable — avoid one-off inline styles or page-specific JS that would need to be reverse-engineered later.
