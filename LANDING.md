# PhacoTrack Landing Page

## What This Is
Static marketing site for **phacotrack.com** — drives App Store downloads for the PhacoTrack iOS app. Lives in the standalone `siradevv/phacotrack-landing` GitHub repo. Independent from the iOS project.

## Stack
- **Next.js 15** (App Router, static export via `output: 'export'`)
- **Tailwind CSS v4** — config via `@theme` in `globals.css` (no `tailwind.config.ts`)
- **TypeScript**
- **No external UI libraries** — pure Tailwind, no animation library
- **System fonts** — `-apple-system` stack, zero font downloads
- **Vercel Web Analytics** — `@vercel/analytics` for anonymous page-view metrics

## Running Locally
```bash
npm run dev        # Dev server (hot reload)
npm run build      # Static export → out/
npx serve out      # Preview production build
```

## Deploying
- Auto-deploys to Vercel on push to `main`
- DNS: `phacotrack.com` points to Vercel

## File Structure
```
phacotrack-landing/
├── next.config.ts              # Static export config
├── vercel.json                 # security headers + PNG type for /opengraph-image
├── assets/og-home.jpg          # screenshot used inside the share image (not served)
├── lib/
│   ├── links.ts                # SITE_URL (www), APP_STORE_URL/ID, CONTACT_EMAIL, MIN_IOS
│   ├── pricing.ts              # US monthly/yearly price source of truth
│   └── faq.ts                  # FAQ text — used by the FAQ section and FAQPage JSON-LD
├── public/
│   ├── app-icon.png / app-icon-small.png / app-store-badge.svg
│   └── screens/*.webp          # 1.3 screenshots from the Sample Practice, 660 px wide
├── app/
│   ├── layout.tsx              # metadata, Smart App Banner, theme colour, JSON-LD
│   ├── page.tsx                # the home page, section by section
│   ├── globals.css             # Tailwind + design tokens (light/dark)
│   ├── privacy/page.tsx        # /privacy — wording must match the in-app copy
│   ├── terms/page.tsx          # /terms   — wording must match the in-app copy
│   ├── opengraph-image.tsx     # share card (built once)
│   ├── icon.png, robots.ts, sitemap.ts
└── components/
    ├── Navbar.tsx              # sticky header, light-on-dark over the hero, mobile menu (client)
    ├── Hero.tsx                # dark hero: headline, phone, rings, live cards
    ├── ScanTypes.tsx           # "AI scanning reads" ticker
    ├── HowItWorks.tsx          # 3 steps: scan → operate & follow up → outcomes
    ├── Outcomes.tsx            # animated error histogram + bars against the published standards
    ├── Features.tsx            # cards showing real app pieces (follow-ups, reminder, timer, SIA…)
    ├── PlacidoRings.tsx        # the ring motif
    ├── motion/                 # MotionRoot, ScrollStory, LiveTimer, CipherText (client)
    ├── Privacy.tsx             # encryption demo + privacy points
    ├── Pricing.tsx             # Free vs Pro (checked against app 1.3)
    ├── FAQ.tsx                 # native <details>, no JavaScript
    ├── FinalCTA.tsx, Footer.tsx
    └── Phone.tsx, Icon.tsx, Section.tsx, AppStoreBadge.tsx   # shared pieces
```

## Design (rebuilt 2026-12-13, second pass the same day)
- **Owner asked for a more professional, less template look with animation** (2026-12-13). Dark "night" sections (hero, outcomes, download) alternate with light ones; an ophthalmic **Placido-ring** motif; editorial section headers (hairline rule, mono index "01 — How it works", big headline with the lead beside it); real app pieces built in HTML instead of icon cards.
- **Brand blue = the app's AccentColor**: `#2A7BE0` light, `#4A91F0` dark. Tokens live in `globals.css`; dark mode overrides the light sections only (night sections stay dark).
- System font (SF Pro) + system mono for labels — no downloaded fonts.
- **Motion** (website only — the app keeps its own no-entrance-motion rule): `components/motion/MotionRoot.tsx` is the one script for scroll effects; sections just add `data-reveal`, `data-animate` (+ `data-grow-x/-y` bars), `data-count`, `data-parallax`. Hero entrance is CSS-only (`.intro-*`, `.line-mask`). `ScrollStory` = sticky "How it works"; `LiveTimer`, `CipherText` = small live demos. Hidden "before" states apply only under `html.js`, and everything is switched off for Reduce Motion.
- Screenshots: take them from the app's **Sample Practice** on the review simulator (made-up patients only, UK date format, status bar 9:41), then `cwebp -q 80 -resize 660 0`. Never use real patients. Chart figures in `Outcomes.tsx` are the Sample Practice's (labelled as such).
- Every claim must match the app and server — the free vs Pro lists, the standards and the privacy lines were checked against 1.3 on 2026-12-13.

## Status
**Live at phacotrack.com.** All sections rendering correctly in both light and dark mode. Auto-deploys via Vercel on push to `main`.
