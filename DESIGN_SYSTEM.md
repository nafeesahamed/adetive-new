# Adetive — "Signal Path" Design System
### Futuristic AI/Automation website · GSAP + Three.js · HubSpot CMS-ready

This is the style guide for the new Adetive website: a futuristic, motion-led site for an AI, automation, HubSpot and Meta partner that also does Odoo ERP consulting. It documents every design decision so any designer or developer — or a future HubSpot theme build — can extend the site consistently.

---

## 1. Concept

**"Signal Path."** The thread running through the whole site is a literal, visualized path a piece of data takes — from a raw enquiry to a closed deal, or from a legacy spreadsheet to a live ERP record. Instead of decorative particles or generic "AI swirls," every 3D/motion element is a stylized version of a real pipeline: nodes, pulses and connections that mirror how Adetive's own product actually moves information. Motion is explanatory, not just atmospheric.

This solves the brief's core ask — a *pictorial representation of how automation and AI work* — by making the hero visual and the "How it works" section literally the same signal-path metaphor, just at different zoom levels.

---

## 2. Color

Avoid the two most common "AI site" clichés (cream + terracotta; pure-black + acid green). Adetive's palette instead pairs a **desert-gold signal color** (a nod to the UAE, and to "signal/gold standard") with a **cyan data-pulse color**, on a **deep space-navy** base — navy rather than true black keeps it feeling like a control room, not a void.

| Token | Hex | Use |
|---|---|---|
| `--c-bg` | `#0A0E1A` | Page background (deep space navy) |
| `--c-surface` | `#101728` | Card/panel base |
| `--c-surface-2` | `#161F35` | Raised surface, gradient partner to surface |
| `--c-gold` | `#FFB13C` | Primary accent — CTAs, highlights, "signal" |
| `--c-gold-2` | `#FF8A3C` | Gradient partner to gold |
| `--c-cyan` | `#37E6DC` | Secondary accent — data, pulses, AI |
| `--c-cyan-2` | `#2AA9FF` | Gradient partner to cyan |
| `--c-violet` | `#7C6CFF` | Tertiary depth accent, used sparingly (5th pipeline node, orbiters) |
| `--c-text` | `#EEF1F8` | Primary text on dark |
| `--c-text-dim` | `#A7AFC4` | Body copy |
| `--c-text-mute` | `#6E7690` | Captions, timestamps, mono labels |

**Signature gradient:** `linear-gradient(115deg, gold → gold-2 → cyan-2 → cyan)` — used on headline emphasis text, CTA buttons, partner badges and the pipeline progress fill. This one gradient is the visual signature of the brand; it should not be recolored or substituted per-section.

---

## 3. Type

| Role | Typeface | Notes |
|---|---|---|
| Display (h1–h4) | **Space Grotesk** (500/600/700) | Geometric, slightly technical — carries the "futuristic" personality without tipping into sci-fi cliché fonts |
| Body | **Inter** (400/500/600/700) | Neutral, highly legible, safe for long-form case studies and HubSpot's rich-text editor |
| Mono / utility | **JetBrains Mono** (400/500) | Eyebrows, tags, stat labels, FAQ numerals, pill badges — anywhere the copy should feel like a system label rather than prose |

Type scale is fluid (`clamp()`), so headlines stay legible from a 5K hero down to a 360px phone without separate breakpoints.

---

## 4. Motion system (GSAP)

Motion has three tiers. Nothing animates without one of these jobs:

1. **Orchestrated hero sequence** — the Three.js signal-path canvas is the one "big" moment per page. It runs continuously but subtly (slow rotation, traveling pulses), and responds gently to cursor position. One per page, never more.
2. **Scroll reveals** (`ScrollTrigger` + `.reveal` class) — cards, stats and section headers fade/rise into place at 88% viewport trigger. Staggered in groups of 4 max so grids don't feel like a slot machine.
3. **Scrubbed progress** — the "How it works" pipeline bar fills and its five steps light up in sync with scroll position (`scrub: true`), turning an explainer into something the visitor *drives* by scrolling. Same device is reused for the Odoo implementation process steps.

Counters (`.stat .num`) count up once, on first entry into view, using GSAP tweening a JS number rather than CSS — keeps them crisp at any locale's number formatting.

`prefers-reduced-motion` is respected globally: the stylesheet forces near-zero animation durations, and `hero-scene.js` checks the media query before running its rotation/pulse loop.

---

## 5. Three.js signature element

**File:** `assets/js/hero-scene.js` (homepage), inline variant in `odoo-implementation-uae.html` (module-orbit variant).

- A `CatmullRomCurve3` through 5 points, rendered as a `TubeGeometry` — this is the "signal path" literally: Enquiry → AI Agent → CRM → Automation → Deal Won.
- 5 glowing sphere + ring nodes mark each stage, colored across the signature gradient.
- 6 small pulses continuously travel along the curve (`curve.getPointAt(t)`), visualizing live data flow.
- A sparse point-cloud starfield sits behind it for depth without noise.
- On the Odoo page, the same *language* (glowing nodes orbiting a wireframe core) represents ERP modules syncing around one database — same visual grammar, different story, so the two pages feel like one system.

Keep future 3D additions consistent with this grammar: **nodes = stages, pulses = data, curve/orbit = the connection between them.** Don't introduce unrelated 3D motifs (e.g. abstract terrain, robots, generic "AI brain" meshes) — they break the metaphor.

---

## 6. Layout & components

- **Numbered steps (01–05)** are used *only* for the two places content is a genuine sequence: the automation pipeline and the Odoo implementation process. They are not used decoratively elsewhere (card grids, solutions, testimonials) — per the design principle that structure should encode real information.
- **Cards** (`.card`) share one visual language across solutions, case studies and research so the site reads as one system, not a template per section.
- **Pill/eyebrow labels** in mono type act as system tags — `AI Agent`, `CRM`, `ERP` — reinforcing that this is technical, categorized information.
- **Stats strip** uses hairline dividers instead of boxed cards, so numbers feel like a dashboard readout, not a marketing badge.

---

## 6b. Surface material — "Liquid Glass"

Every raised surface (nav, buttons, cards, testimonial cards, the CTA banner, badges/pills, the mobile nav dropdown) uses a shared iOS-style frosted-glass treatment rather than a flat fill, defined once as tokens in `style.css` `:root`:

| Token | Purpose |
|---|---|
| `--glass-sheen` | Diagonal soft-white gradient layered into the background — the "glossy" highlight, strongest top-left, fading by ~60% across the surface |
| `--glass-border` | `rgba(255,255,255,0.14)` hairline edge |
| `--glass-edge` | `inset` box-shadow, a 1px bright top line that reads as light catching the glass edge |
| `--glass-blur` | `blur(20px) saturate(180%)` — always paired with a `-webkit-backdrop-filter` fallback |

Rules of use:
- Glass surfaces need `overflow:hidden` (or already have it) so the sheen/rounded corners clip cleanly — don't add the sheen gradient to an element with sharp corners exposed.
- The signature gold→cyan gradient (`--grad-signal`) stays as-is on `.btn-primary`; glass is layered on **top** of it via `.btn::before` (a sheen overlay, `mix-blend-mode: overlay`), not used to replace the gradient.
- Hairline-divider elements (`.pipeline-track`, `.stat` dividers, `footer` top border, `.faq-item`, `.divider`) are deliberately **not** glass — they're structural lines, not surfaces, and turning them into panels would undercut the "dashboard readout" principle above.
- When adding a new panel-like component, reuse the same token recipe (sheen background + `--glass-border` + `--glass-edge` + `--glass-blur`) instead of inventing a new translucency value, so all glass reads as one material.

---

## 7. SEO / AEO hooks built in

- Semantic heading order (single `h1` per page, `h2` per section) on every template.
- `Organization`, `Service`, `FAQPage` and `Review`/`AggregateRating` JSON-LD schema included on the homepage, Odoo page and testimonials page — written for both classic SEO and answer-engine optimization (AEO), since FAQ schema is what LLM-based answer engines lean on most.
- The Odoo page front-loads intent-matched phrases ("Odoo on-premise UAE," "Odoo implementation Abu Dhabi," "self-hosted Odoo server") in headings, pills and FAQ copy — not stuffed, but present in natural sentences and in an explicit FAQ block designed to be lifted verbatim by an answer engine.
- Every page ships its own unique `<title>`, meta description, canonical URL and Open Graph tags — required before this can rank distinctly from the others.
- `sitemap.xml` and `robots.txt` are included at the project root; on go-live, submit the sitemap in Google Search Console and Bing Webmaster Tools to accelerate indexing.

---

## 8. Performance & security notes (for the HubSpot CMS build)

- All heavy libraries (GSAP, Three.js) load from CDN with `defer`-friendly placement at the end of `<body>`; nothing render-blocking sits in `<head>` except fonts and CSS.
- The Three.js scene renders to a single `<canvas>` per page and pauses/limits work via `devicePixelRatio` capping — keeps mobile GPUs from being taxed.
- No inline event handlers; all interactivity lives in `assets/js/main.js`, so HubSpot's CSP and module system can manage it cleanly.
- Images should be re-hosted through HubSpot's File Manager (or a CDN) and served as WebP with explicit `width`/`height` to protect Core Web Vitals (CLS/LCP) once migrated.
- Forms should be swapped for native HubSpot forms module on CMS migration (not a third-party form embed) so submissions land directly in the CRM without a Zapier hop.

---

## 9. Converting to HubSpot CMS (implementation notes)

1. Each `<section>` in `index.html` maps to one HubL module (`Hero`, `Pipeline`, `SolutionsGrid`, `PartnerStrip`, `Stats`, `CaseStudiesPreview`, `ResearchPreview`, `TestimonialsPreview`, `CTA`). Keep the class names as-is when porting so `style.css` can be dropped into the theme's CSS unmodified.
2. `assets/css/style.css` and `assets/js/*.js` become theme-level static assets (`{{ require_js "..." }}` / `{{ get_asset_url() }}`), not page-level embeds — this way every template shares one design system.
3. Repeatable content (testimonials, case studies, research articles) should move into HubDB tables or Blog posts so non-technical marketers can add new ones without touching a template — the current HTML cards give you the exact fields you'll need as HubDB columns (`tag`, `title`, `body`, `link`).
4. FAQ schema on the Odoo page should be generated dynamically from a HubDB "FAQ" table so schema and visible content can never drift out of sync.
5. Retain the JSON-LD blocks as-is inside each template's `<head>`, just interpolate HubDB/HubL variables where content becomes dynamic.

---

## 10. File map (current static build)

```
/
├── index.html                     Homepage
├── about.html                     About / brand story / partner certifications
├── odoo-implementation-uae.html   Odoo ERP — on-premise UAE deployment (SEO/AEO focus)
├── case-studies.html              Detailed client case studies
├── research.html                  Research / insight hub
├── testimonials.html              Written + video testimonials, review schema
├── robots.txt
├── sitemap.xml
├── DESIGN_SYSTEM.md               This file
└── assets/
    ├── css/style.css              Full design system (tokens + components)
    └── js/
        ├── main.js                Nav, ScrollTrigger reveals, pipeline scrub, FAQ, video swap
        └── hero-scene.js          Three.js "Signal Path" hero visualization
```
