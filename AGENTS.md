<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENT.md — PIXELS Digital Studio Architecture & Engineering Rules

## 1. Identity & Design System (PIXELS Brutalist-Geometric)

- **Brand:** PIXELS (`PIXLES.INQUIRY@GMAIL.COM` | `+201017244898` | `+201011654789`).
- **Aesthetic:** Light-mode Brutalist-Geometric architectural grid (`#F4F4F2` off-white canvas, `#1C1C1C` dark charcoal, `#C8C8C8` concrete gray, `#69984b` vibrant terracotta orange).
- **Strict Contrast Rule:** Any text, icon, border, or monogram placed over `#69984b` (Orange) MUST strictly be `#FFFFFF` (Pure White).
- **Geometry:** 45-degree chamfered corners via custom CSS `clip-path` utilities (`chamfer-tl`, `chamfer-tr`, `chamfer-bl`, `chamfer-br`, `chamfer-all`), crisp 1px structural grid borders, and technical blueprint grid overlays.
- **Typography:**
  - Display: `Chakra Petch` (Bold/SemiBold, uppercase, tight tracking).
  - Monospace/Technical: `JetBrains Mono` (labels, contact metadata, counters, index numbers).

## 2. Strict Modular Feature-Driven Architecture

Never place business logic, state, or heavy UI inside `src/app/`. `src/app/` is strictly for routing, layouts, metadata, error boundaries, and API route handlers.

```text
my-app/
├── public/
│   ├── og-image.png
│   ├── llms.txt                    # AI Search Engines & LLM Crawler Index
│   └── manifest.webmanifest
└── src/
    ├── app/                        # Routing, Metadata, Sitemap, Robots, Error Boundaries
    │   ├── layout.tsx              # Fonts (next/font), Lenis, QueryProvider, Sonner, JSON-LD
    │   ├── page.tsx                # Imports <HomeView/> from features/home
    │   ├── not-found.tsx           # Custom Brutalist 404 Page
    │   ├── error.tsx               # Custom Client Error Boundary Recovery Page
    │   ├── global-error.tsx        # Root Layout Fallback Error Boundary
    │   ├── sitemap.ts              # Dynamic XML Sitemap
    │   ├── robots.ts               # Search Engine & AI Bot Rules
    │   ├── opengraph-image.tsx     # Dynamic Edge OG Image Generator
    │   └── api/
    │       └── contact/route.ts    # Validated & Rate-Limited Contact Endpoint
    ├── assets/                     # Custom SVG Geometric Marks (P-Monogram, Wireframes)
    ├── components/
    │   ├── layout/                 # Header (P-logo + vertical grid line + MENU/CONTACT), SplitFooter
    │   ├── shared/                 # ChamferedBox, BlueprintGrid, SectionHeader, ErrorBoundary
    │   └── ui/                     # 100% Custom UI Primitives (Button, Input, Modal, Drawer, Accordion)
    ├── features/
    │   ├── home/                   # Hero, Stats, ServicesGrid, PrinciplesAccordion, ProjectsCarousel, CtaBanner
    │   ├── projects/               # URL-synced filtering via paramsync, ProjectModal, ProjectCards
    │   └── contact/                # Quote/Contact Drawer & Form (Zod + TanStack Mutation + Sonner)
    ├── hooks/                      # useDebounce, useMediaQuery, useScrollProgress
    ├── lib/                        # lenis.ts, gsap-registry.ts, security.ts (rate-limit & sanitize)
    ├── providers/                  # QueryProvider.tsx, SmoothScrollProvider.tsx, AppProviders.tsx
    ├── services/                   # Typed fetch/API client wrapper
    ├── store/                      # Zustand UI store (menuDrawerOpen, contactModalOpen, activeFilter)
    ├── types/                      # Global shared TypeScript interfaces
    └── utils/                      # cn.ts, formatters.ts, seo.ts
3. Tech Stack & Strict Coding Rules
TypeScript: Strict mode ("strict": true). ZERO any types allowed. Explicit return types and interfaces for all modules.

Custom Components Only: Do NOT install external UI libraries (no MUI, Chakra, or pre-built component kits). Build lightweight, accessible, zero-boilerplate components in src/components/ui/ with proper ARIA roles and keyboard focus traps.

Animation Architecture (GSAP + Framer Motion + Lenis):

Lenis: Synced with GSAP ScrollTrigger inside SmoothScrollProvider. Respect prefers-reduced-motion.

GSAP + ScrollTrigger: Animate ONLY GPU-composited properties (transform, opacity, clip-path). Always wrap in gsap.context() and revert on unmount.

Framer Motion: Use for micro-interactions, accordion transitions (AnimatePresence), and drawers.

State & URL Sync:

Zustand: Global UI state (isMenuOpen, isContactOpen, selectedProjectId).

paramsync: Synchronize project category filters and active modal states with URL search parameters.

TanStack Query: Handle API mutations (useMutation) with optimistic feedback and sonner notifications.

Validation & Security:

Zod: Shared validation schemas between client forms and /api/contact.

Security: CSP, HSTS, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, honeypot anti-spam field, XSS sanitization, and sliding-window IP rate limiting.

4. Core Web Vitals (100/100) & Best Practices Mandate
LCP (< 1.2s): Hero image MUST use next/image with priority, fetchPriority="high", explicit sizes, and static/base64 blur placeholder. Never lazy-load above-the-fold assets.

CLS (0.00): Load Chakra Petch and JetBrains Mono via next/font/google with display: 'swap' and fallback metrics. Reserve explicit aspect ratios (aspect-[16/9], aspect-[4/3]) for all images, grids, and dynamic containers.

INP (< 50ms): Keep main-thread hydration light by keeping src/app/page.tsx and static sections as React Server Components (RSC), isolating client interactivity to leaf components ('use client'), and dynamically importing off-screen modals/drawers (next/dynamic).

Accessibility (100/100): Semantic HTML5 landmarks (<header>, <main>, <section>, <footer>), strict heading hierarchy (h1 -> h2 -> h3), visible keyboard focus rings (focus-visible:outline-2), and aria-label on all icon-only buttons.
```

1 Inspect first. Change nothing until I approve.
2 Rate every finding: Critical / High / Medium / Low.
3 Show evidence: file name, line number, or query.
4 Say if it's CONFIRMED (verified) or THEORETICAL
(possible).
5 Give a simple fix that fits the size of my app.
6 Ask before big changes: database, login, packages,
deletes.
7 After each fix, test it and prove nothing else broke.