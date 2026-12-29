# CRIMSON PROTOCOL — Soumyadip Maiti portfolio

Personal portfolio of Soumyadip Maiti, an AI/ML developer and creative
technologist. A static single-page site with a cinematic entrance, a
full portfolio, and one extra page: `/the-real-developer`.

The visual identity is **Racing Red × Carbon Black**: carbon black and graphite
surfaces, snow white and metallic silver type, and racing red (`#E52432`) used
only for accents, indicators, primary actions and hover states. All colours are
solid. There are no gradients in the page design.

## Overview

- Framework: React 19 + TypeScript, built by Vite 8.
- Routing: React Router 7, browser history.
- Styling: plain CSS with design tokens (`src/styles/`), Tailwind v4 is set up
  but the site styles come from the hand-written CSS files.
- Backend: none. No API routes, no database, no server code.
- Data: local TypeScript files in `src/data/`.
- Secrets: none. The project has no keys, tokens or credentials.

## Features

- **Cinematic entrance** (`src/components/EnterTransition.tsx`). Entering the
  site opens a circular reveal at the button, with light rings, red tear slices
  and a short particle burst. The headline lifts with a brief chromatic split.
  Everything is CSS transforms except one small canvas for the particles.
  One trigger only: extra clicks are ignored. `prefers-reduced-motion` skips
  the whole effect.
- **Top navigation:** compact sticky bar, active section indicator, mobile
  sheet. Sections: home, about, skills, projects, experience, contact.
- **Hero:** oversized headline, primary and secondary calls to action, and an
  interactive clay robot.
- **About:** story, quick facts, and the developer portrait inside a swinging
  lanyard badge. The badge can be dragged, and its straps hang from the
  section heading.
- **Skills:** grouped skill matrix with levels.
- **Projects:** project card with screenshot, role, stack, live link and repo.
- **Experience and education:** timeline with red markers.
- **Certificates:** interactive bookshelf; each cover opens a viewer with the
  certificate image and a PDF link.
- **Contact:** email, social links and the private WhatsApp line. The number is
  never printed on the page; the invitation opens a QR scanner dialog.
- **Hidden page** (`/the-real-developer`) and a hidden "LET'S BE HONEST"
  section reachable from the footer.
- **Resilience:** error boundary, lazy chunks with skeleton loaders, focus-trapped
  dialogs, reduced-motion support.

## Technology stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 8, `tsc --noEmit` on build |
| Routing | React Router 7 |
| Styling | CSS custom properties + hand-written CSS |
| Motion | CSS animations and transitions |
| Animation helpers | `motion` / `framer-motion` (Originkit components) |
| Typography | Space Grotesk, Inter, JetBrains Mono (Google Fonts) |
| Images | AVIF with WebP and JPEG fallbacks |
| Hosting config | `vercel.json` (rewrite, headers, caching) |

## Design tokens

Defined once at the top of `src/styles/portfolio.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--color-primary` | `#E52432` | Racing red: primary buttons, active nav, indicators, accents |
| `--color-primary-dark` | `#A81725` | Dark red hover state |
| `--color-background` | `#111315` | Carbon black page background |
| `--color-surface` | `#1B1E22` | Dark graphite surfaces |
| `--color-card` | `#282B30` | Charcoal cards |
| `--color-silver` | `#C6C9CE` | Metallic silver, secondary labels |
| `--color-text` | `#F4F4F4` | Snow white body text |
| `--color-muted` | `#A0A4AA` | Cool grey supporting text |
| `--color-border` | `#383B40` | Subtle borders |
| `--color-light` | `#F1F0EC` | Light surface (QR and certificate backing) |

Short aliases (`--bg`, `--card`, `--ink`, `--muted`, `--line`, `--crimson`)
point at the same values, so old rules and new rules share one palette.

## Project structure

```
.
├── components/originkit/ui/   # Originkit components: clay robot, lanyard badge,
│                              # bookshelf, QR scanner, frost glass card
├── public/
│   ├── certificates/          # Certificate images and PDFs
│   ├── images/                # Developer portrait (avif + webp)
│   ├── projects/              # Project screenshots
│   ├── favicon.svg, icons, og-image.jpg, site.webmanifest
│   ├── robots.txt, sitemap.xml
├── scripts/generate-icons.mjs # Regenerates the PNG icons
├── src/
│   ├── components/            # Page sections and UI components
│   ├── data/                  # portfolio.ts (content), site.ts (URL, metadata)
│   ├── hooks/                 # useReveal, usePageMeta
│   ├── pages/                 # Portfolio.tsx, RealDeveloper.tsx
│   ├── styles/                # portfolio, integration, responsive, effects
│   ├── App.tsx                # Routes, Suspense, error boundary
│   └── main.tsx
├── index.html                 # Static metadata, JSON-LD, fonts, icons
├── vercel.json                # SPA rewrite, security and cache headers
└── README.md
```

## Installation

Requirements: Node.js 20 or newer and npm.

```bash
npm ci
```

Use `npm ci` to install the exact versions from `package-lock.json`.

## Local development

```bash
npm run dev
```

Open the printed address (by default `http://127.0.0.1:5173`). If that port is
busy, Vite picks the next free one and prints it.

## Environment variables

None. The site is static and reads no secrets at build time or in the browser.
Do not add private keys to the frontend: every file in `src/` ships to users.

## Build

```bash
npm run build
```

This runs `tsc --noEmit` and then `vite build`. Output goes to `dist/`. To test
the production build locally:

```bash
npm run preview
```

## Available scripts

| Script | Action |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Typecheck, then production build into `dist/` |
| `npm run preview` | Serve the built `dist/` folder |
| `node scripts/generate-icons.mjs` | Regenerate PNG icons from the SVG mark |

There is no test runner in this project. Checks are the typecheck, the build,
and manual review of routes, widths and the console.

## Backend and API configuration

There is no backend. The site is fully static: no API routes, no database, no
authentication and no server-side functions. Forms and dialogs are local UI
only. Contact happens through `mailto:`, the social links and WhatsApp.

Because there is no server, this project deliberately has no Redis, job queue,
rate limiter, database migrations, backup job or load balancer.

## Deployment notes

Live site: https://soumyadipmaiti.vercel.app.

`vercel.json` sets the SPA rewrite plus security and cache headers. To deploy,
build the project and serve `dist/` as static files with a rewrite of all paths
to `index.html`.

If the domain changes, update the URL in `src/data/site.ts`, `index.html`,
`public/robots.txt` and `public/sitemap.xml`.

## Credits

- Design and code: Soumyadip Maiti.
- Component library: Originkit components, vendored in
  `components/originkit/ui/` and adapted to this design system.
- Fonts: Space Grotesk, Inter and JetBrains Mono, served by Google Fonts.

No license file is included. All rights reserved.
