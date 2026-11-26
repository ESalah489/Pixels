# PIXELS — Digital Engineering & Creative Architectural Studio

> **BUILDING WITH PRECISION. DELIVERING WITH CONFIDENCE.**
> Enterprise-grade Next.js (App Router) platform for **PIXELS**, engineered on a strict Brutalist-Geometric design system and architected for **100/100 Lighthouse Core Web Vitals** across Performance, Accessibility, Best Practices, and SEO.

---

## 1. Visual Identity & Design System

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Canvas** | `#F4F4F2` | Primary architectural light-mode surface |
| **Charcoal** | `#1C1C1C` | Structural typography, borders, and dark monolith panels |
| **Concrete** | `#C8C8C8` | Secondary structural panels and hairline dividers |
| **Terracotta** | `#69984b` | Primary brand accent (strictly paired with `#FFFFFF` foregrounds) |
| **Pure White** | `#FFFFFF` | High-contrast foreground over `#69984b` and `#1C1C1C` |

- **Typography:** `Chakra Petch` (uppercase display headings) + `JetBrains Mono` (technical coordinates, indices, and telemetry metadata) loaded via `next/font/google` with `display: "swap"`.
- **Geometry:** Custom 45-degree CSS `clip-path` chamfers (`chamfer-tl`, `chamfer-tr`, `chamfer-br`, `chamfer-bl`, `chamfer-tl-br`, `chamfer-tr-bl`, `chamfer-all`) and 1px structural blueprint grids.
- **Custom Inline SVGs:** Zero icon-kit bloat for brand geometry—custom `PixelsMonogram` (`P` mark) and isometric `ServiceWireframe` schematics live in `src/assets/`.

---

## 2. Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, React Server Components)
- **UI Runtime:** React `19.3.0` + TypeScript `5` (`"strict": true`, zero `any`)
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/turbopack`)
- **Motion & Smooth Scroll:**
  - **Lenis:** Synchronized with GSAP `ScrollTrigger` and automatically locked whenever any modal or drawer opens (`acquireOverlayLenisLock`).
  - **GSAP + ScrollTrigger:** GPU-composited hero reveals and scroll-triggered telemetry counters wrapped in `gsap.context()`.
  - **Framer Motion:** Accessible accordion transitions, filter animations, smart-scroll header, and subtle hover micro-interactions (`prefers-reduced-motion` aware).
- **State & URL Synchronization:**
  - **Zustand:** Lightweight global UI store (`MenuDrawer`, `ContactDrawer`, active project modal state).
  - **`paramsync` (`paramsync/next`):** Zero-latency bidirectional URL search-parameter sync for project category filters (`?category=COMMERCIAL`) and shareable project dossiers (`?project=monolith-civic-atrium`).
- **Forms, Mutations & Security:**
  - **TanStack React Query + Sonner:** Async inquiry submission (`useMutation`) with brutalist toast notifications.
  - **Zod v4:** Shared client/server schema validation (`contactFormSchema`), honeypot anti-spam trap, XSS sanitization, sliding-window IP rate limiting, and hardened HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `nosniff`).

---

## 3. Modular Feature-Driven Architecture

```text
pixels/
├── public/
│   ├── images/                     # Monochrome brutalist architectural assets
│   ├── icon-192.png                # PWA icon (192x192)
│   ├── icon-512.png                # PWA icon (512x512)
│   ├── og-image.png                # Static Open Graph fallback card (1200x630)
│   ├── llms.txt                    # AI Search & LLM crawler index
│   └── manifest.webmanifest        # Web App Manifest
├── src/
│   ├── app/                        # Routing, Metadata, Sitemap, Robots, Error Boundaries
│   │   ├── api/contact/route.ts    # Validated, sanitized & rate-limited POST endpoint
│   │   ├── apple-icon.png          # Apple Touch Icon (180x180)
│   │   ├── error.tsx               # Segment runtime error boundary
│   │   ├── favicon.ico             # Multi-size PIXELS favicon (16/32/48)
│   │   ├── global-error.tsx        # Root layout fallback error boundary
│   │   ├── globals.css             # Tailwind v4 tokens, chamfers & blueprint utilities
│   │   ├── icon.svg                # Scalable vector browser tab icon
│   │   ├── layout.tsx              # Fonts, JSON-LD structured data & AppProviders
│   │   ├── not-found.tsx           # Custom brutalist 404 diagnostic page
│   │   ├── opengraph-image.tsx     # Dynamic Next.js OG image generator (1200x630)
│   │   ├── page.tsx                # Pure Server Component rendering <HomeView />
│   │   ├── robots.ts               # Standard + AI search crawler directives
│   │   └── sitemap.ts              # XML Sitemap generator
│   ├── assets/                     # Custom inline SVGs (PixelsMonogram, ServiceWireframes)
│   ├── components/
│   │   ├── layout/                 # Smart-scroll Header, full-screen MenuDrawer, SplitFooter
│   │   ├── shared/                 # ChamferedBox, BlueprintGrid, SectionHeader, ErrorBoundary
│   │   └── ui/                     # Zero-dependency accessible Button, Input, Drawer, Modal, Accordion
│   ├── features/
│   │   ├── contact/                # ContactDrawer quote brief form (Zod + TanStack Query)
│   │   ├── home/                   # HomeView + Hero, Stats, Services, Principles, Projects, CTA
│   │   └── projects/               # URL-synced ProjectsExplorer, ProjectCard, lazy ProjectModal
│   ├── hooks/                      # useMediaQuery, useDebounce, useScrollProgress
│   ├── lib/                        # lenis.ts, gsap-registry.ts, security.ts
│   ├── providers/                  # QueryProvider, SmoothScrollProvider, AppProviders
│   ├── services/                   # Typed API client wrapper (api.ts)
│   ├── store/                      # Zustand UI store (useUiStore.ts)
│   ├── types/                      # Strict shared TypeScript interfaces
│   └── utils/                      # cn.ts, formatters.ts, seo.ts
├── AGENTS.md                       # Studio engineering & architectural rules
└── next.config.ts                  # AVIF/WebP config, compression & strict CSP/HSTS headers
```

---

## 4. Getting Started

### Prerequisites
- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (Turbopack)
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Variables (Optional)

Create a `.env.local` file in the project root to customize the canonical deployment URL used in Open Graph tags, `sitemap.xml`, `robots.txt`, and JSON-LD:

```env
NEXT_PUBLIC_SITE_URL=https://pixels-studio.vercel.app
```

### Production Verification & Build

```bash
# Run ESLint checks
npm run lint

# Create an optimized production build
npm run build

# Start the production server
npm run start
```

---

## 5. SEO, AI Readiness & API Endpoints

- **`/`** — Studio overview, animated telemetry, services matrix, interactive execution principles, and URL-synced project archive.
- **`/?category=COMMERCIAL|INDUSTRIAL|DIGITAL`** — Deep-linkable sector filtering powered by `paramsync/next`.
- **`POST /api/contact`** — Protected inquiry dispatch endpoint with honeypot detection, XSS escaping, Zod validation, and sliding-window IP rate limiting (`5 req / 60s`).
- **`/llms.txt`** — Structured Markdown index for AI search engines (Gemini, ChatGPT, Perplexity, Claude).
- **`/opengraph-image`**, **`/sitemap.xml`**, **`/robots.txt`** — Automated social cards and crawler discovery routes.

---

## 6. Official Studio Contact

- **Email:** `PIXLES.INQUIRY@GMAIL.COM`
- **Direct Lines:** `+201017244898` | `+201011654789`
