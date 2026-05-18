# American Dream — Interactive Brand Experience Platform

A cinematic, modular sales presentation platform for the American Dream entertainment-retail destination. Built to drive leasing inquiries, sponsorship conversations, event bookings, and partnership opportunities through an immersive, chapter-based digital experience.

---

## Overview

This is not a traditional marketing website. It's an interactive brand platform designed as a chapter-based, fullscreen presentation system — purpose-built for enterprise sales conversations with prospective retail tenants, luxury brands, sponsors, and event organizers.

The experience is modelled after the pacing and structure of premium keynote presentations: each chapter is a fullscreen, self-contained module with cinematic transitions between sections.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 (App Router) | Framework, routing, image optimization |
| TypeScript | 5 | Type safety throughout |
| TailwindCSS | 4 | Design tokens, utility classes |
| Framer Motion | 12 | Chapter transitions, UI animation |
| next/image | — | Optimized image delivery (AVIF/WebP) |

---

## Architecture

The core concept is a **state-machine navigation model** — rather than a scrolling page, `app/page.tsx` manages a chapter index that determines which fullscreen module is rendered. Transitions are pure crossfades (opacity only) for maximum elegance.

```
american-dream/
│
├── app/
│   ├── page.tsx            # Chapter orchestrator & state machine
│   ├── layout.tsx          # Root layout — fonts, meta, viewport lock
│   └── globals.css         # Design system tokens, base styles
│
├── chapters/               # 7 self-contained chapter modules
│   ├── 00-Intro.tsx        # Fullscreen hero — primary CTA
│   ├── 01-About.tsx        # Scale & market reach overview
│   ├── 02-RetailLuxury.tsx # Retail & luxury leasing showcase
│   ├── 03-Dining.tsx       # F&B & lifestyle storytelling
│   ├── 04-Entertainment.tsx # Attractions & venue highlights
│   ├── 05-Events.tsx       # Events platform & sponsorship tiers
│   └── 06-Leasing.tsx      # Leasing paths & contact
│
├── components/
│   └── navigation/
│       ├── TopNav.tsx      # Apple-style persistent top navigation
│       ├── ChapterNav.tsx  # Bottom progress dots & prev/next
│       └── ChapterMenu.tsx # Fullscreen chapter overlay menu
│
├── lib/
│   └── chapters.ts         # Chapter config & TypeScript interfaces
│
└── public/images/          # Cinematic photography & renders
    ├── hero.png
    ├── luxury.png
    ├── retail.png
    ├── dining.png
    ├── entertainment.png
    └── events.png
```

---

## Navigation System

Three layers work together:

1. **TopNav** — Always-visible Apple-style bar. `AD` wordmark left, chapter links centred, `Enquire ↗` right. Active chapter is indicated by an animated cyan underline via Framer Motion `layoutId`.

2. **ChapterNav** — Minimal bottom strip. Animated dot pills (active = cyan elongated pill) plus `← Prev` / `Next →` text controls.

3. **Keyboard** — `←` `→` arrow keys navigate between chapters globally.

---

## Design System

### Colours

| Token | Value | Usage |
|---|---|---|
| `#050507` | Near-black | Primary background |
| `#0e0e12` | Dark charcoal | Secondary backgrounds |
| `#f0f0f5` | Off-white | Primary text |
| `#8a8a9a` | Silver | Secondary text |
| `#4a4a5a` | Muted grey | Labels, tertiary |
| `#00e5ff` | Electric cyan | CTAs, active states, glows |
| `#c9a84c` | Warm gold | Luxury tier, leasing accents |

### Typography

- **Display (headlines)**: Playfair Display — serif, editorial weight
- **UI & body**: Inter — clean, legible, neutral
- **Labels & data**: Space Grotesk — geometric, monospaced character

### Motion Principles

- Chapter transitions: pure `opacity` crossfade — 0.55s in, 0.30s out
- No scale transforms on page transitions (too gimmicky)
- Per-element animation only used where it adds genuine clarity (stat counters, tab indicators)
- `layoutId` spring physics for nav active states

---

## Chapter Layout Rules

Every image-backed chapter (`Intro`, `Retail`, `Dining`, `Entertainment`) follows the same layout contract:

```
┌─────────────── TopNav (52px) ────────────────┐
│                                               │
│              [fullscreen image]               │
│                                               │
│  ┌──────────────────────────────────────┐    │
│  │  Label (mono 10px, tracking 0.42em)  │    │
│  │  H2 Headline (clamp 2–5rem, lh 1.08) │    │
│  │  Body copy (0.95rem, lh 1.75)        │    │
│  │  CTAs                                │    │
│  └──────────────────────────────────────┘    │
└─────────────── ChapterNav (52px) ────────────┘
```

Content padding: `5rem` horizontal consistently across all chapters.

---

## Performance

- `next/image` with `quality={90}`, AVIF/WebP via `next.config.ts`
- `experimental.optimizeCss: true` in Next.js config
- All chapters are `lazy()` loaded — only the active chapter is in the bundle
- `Suspense` fallback is a single pulsing `1px` vertical line
- No third-party scroll libraries — native `overflow: hidden` on `body`
- Framer Motion `AnimatePresence mode="wait"` prevents transition races

---

## Adding Real Video (Hero)

The hero supports a background video. To activate, replace the `<Image>` in `chapters/00-Intro.tsx` with:

```tsx
<video
  autoPlay muted loop playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="/videos/hero.mp4" type="video/mp4" />
</video>
```

---

## Contact Addresses

Update these in the relevant chapter files when going live:

| Enquiry Type | Address |
|---|---|
| Leasing | `leasing@americandream.com` |
| Sponsorship | `sponsorship@americandream.com` |
| Events | `events@americandream.com` |

---

## Deployment

Optimised for Vercel:

```bash
npm run build
npx vercel --prod
```

---

## License

Proprietary — American Dream Meadowlands. All rights reserved.
