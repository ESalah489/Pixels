import type { PrincipleItem, ServiceItem, StatMetric } from "@/types";

// Compact monochrome architectural blur placeholder (16x9 neutral concrete gradient)
export const MONOCHROME_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAeEAACAQQDAQAAAAAAAAAAAAABAgADBAUSESExgf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwClXPrTuaoUu6jlQNDr771J4K8taF6qs7KpQjZxwB9iIH//2Q==";

export const STATS_METRICS: readonly StatMetric[] = [
  {
    id: "stat-projects",
    index: "01",
    numericTarget: 250,
    suffix: "+",
    label: "DELIVERED BUILDS",
    sublabel: "ENTERPRISE DIGITAL & SPATIAL SYSTEMS",
  },
  {
    id: "stat-years",
    index: "02",
    numericTarget: 16,
    suffix: "+",
    label: "YEARS EXPERIENCE",
    sublabel: "ARCHITECTURAL & SYSTEMS MASTERY",
  },
  {
    id: "stat-precision",
    index: "03",
    numericTarget: 98,
    suffix: "%",
    label: "ON-TIME PRECISION",
    sublabel: "DETERMINISTIC MILESTONE EXECUTION",
  },
  {
    id: "stat-deployments",
    index: "04",
    numericTarget: 500,
    suffix: "+",
    label: "GLOBAL AUDITS",
    sublabel: "MISSION-CRITICAL INFRASTRUCTURE NODES",
  },
];

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: "srv-structural-web",
    index: "01",
    tag: "SYS.01 // CORE DIGITAL ARCHITECTURE",
    title: "STRUCTURAL WEB PLATFORMS",
    description:
      "Server-first Next.js ecosystems, modular TypeScript architectures, and zero-CLS interfaces engineered for sub-second global velocity.",
    specs: ["100/100 CORE WEB VITALS", "MODULAR RSC ARCHITECTURE", "EDGE SECURITY"],
    wireframe: "structural",
    featured: true,
  },
  {
    id: "srv-commercial-infra",
    index: "02",
    tag: "SYS.02 // ENTERPRISE PORTALS",
    title: "COMMERCIAL INFRASTRUCTURE",
    description:
      "High-conversion commercial towers, interactive BIM/spatial configurators, and resilient B2B transaction pipelines.",
    specs: ["SPATIAL CONFIGURATORS", "TYPED API CONTRACTS", "MULTI-REGION CDN"],
    wireframe: "commercial",
  },
  {
    id: "srv-industrial-ops",
    index: "03",
    tag: "SYS.03 // TELEMETRY & COMMAND",
    title: "INDUSTRIAL TELEMETRY UI",
    description:
      "High-contrast operational command centers, real-time logistics dashboards, and predictive twin interfaces for heavy industry.",
    specs: ["REAL-TIME TELEMETRY", "WCAG AAA CONTRAST", "SUB-50MS INP"],
    wireframe: "industrial",
  },
  {
    id: "srv-geometric-brand",
    index: "04",
    tag: "SYS.04 // VISUAL SYSTEMS & MOTION",
    title: "BRUTALIST DESIGN SYSTEMS",
    description:
      "Mathematical grid governance, custom geometric iconography, and GPU-composited GSAP & Framer Motion choreography.",
    specs: ["DESIGN TOKEN GOVERNANCE", "GPU MOTION CHOREOGRAPHY", "BESPOKE SVG"],
    wireframe: "geometric",
  },
];

export const PRINCIPLES_LIST: readonly PrincipleItem[] = [
  {
    id: "prc-01",
    index: "01",
    code: "PRINCIPLE 01 // LOAD-BEARING CODE",
    title: "STRUCTURAL INTEGRITY BEFORE ORNAMENT",
    leftHeadline: "LOAD-BEARING ARCHITECTURE ENGINEERED FIRST.",
    leftDescription:
      "We treat digital infrastructure like reinforced concrete: strict type contracts, resilient state boundaries, and verified API schemas come before surface decoration.",
    summary:
      "Every layout grid, API boundary, and data schema is stress-tested under real operational load so interfaces never fracture at scale.",
    protocolSteps: [
      "End-to-end TypeScript strictness with zero runtime assumptions",
      "Shared Zod contract validation across client forms and server routes",
      "Isolated fault-tolerant error boundaries per architectural module",
    ],
    technicalNote: "ZERO RUNTIME ANY // STRICT ZOD VALIDATION // DETERMINISTIC GRIDS",
    imageSrc: "/images/principle-01.jpg",
    imageAlt: "Monochrome cantilevered brutalist concrete atrium structure",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-02",
    index: "02",
    code: "PRINCIPLE 02 // MATHEMATICAL CLARITY",
    title: "45-DEGREE GEOMETRIC DISCIPLINE",
    leftHeadline: "MATHEMATICAL PROPORTION ACROSS EVERY PIXEL.",
    leftDescription:
      "Every chamfered edge, 1px structural rule, and typographic ratio follows a strict blueprint coordinate system—eliminating visual ambiguity.",
    summary:
      "Precision geometry guides operator attention effortlessly across complex industrial data, spatial twins, and enterprise workflows.",
    protocolSteps: [
      "Crisp 45-degree polygon chamfers and 1px structural grid lines",
      "WCAG AAA high-contrast token pairing (#FFFFFF strictly over #E65132)",
      "Responsive fluid scaling from 320px handhelds to 4K command walls",
    ],
    technicalNote: "1PX STRUCTURAL BORDERS // CHAKRA PETCH + JETBRAINS MONO",
    imageSrc: "/images/principle-02.jpg",
    imageAlt: "Monochrome industrial concrete vault ribs in sharp daylight",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-03",
    index: "03",
    code: "PRINCIPLE 03 // SUB-SECOND VELOCITY",
    title: "ZERO-COMPROMISE PERFORMANCE BUDGETS",
    leftHeadline: "SUB-SECOND SPEED AS A NON-NEGOTIABLE SPEC.",
    leftDescription:
      "Speed is structural trust. Server-first rendering, surgical dynamic imports, and GPU-composited motion keep every interaction instantaneous.",
    summary:
      "Off-screen drawers and modals split cleanly out of the initial bundle so Largest Contentful Paint stays under 1.2s and INP remains below 50ms.",
    protocolSteps: [
      "React Server Components first with minimal leaf client islands",
      "AVIF/WebP priority asset pipeline with zero layout shift (CLS 0.00)",
      "GPU-only transform & opacity choreography synced with Lenis",
    ],
    technicalNote: "LCP < 1.2S // CLS 0.00 // INP < 50MS // NEXT.JS APP ROUTER",
    imageSrc: "/images/principle-03.jpg",
    imageAlt: "Monochrome brutalist high-rise facade with geometric grid rhythm",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-04",
    index: "04",
    code: "PRINCIPLE 04 // ACCOUNTABLE DELIVERY",
    title: "TRANSPARENT TELEMETRY & EXECUTION",
    leftHeadline: "DIRECT PRINCIPAL ACCOUNTABILITY TO COMPLETION.",
    leftDescription:
      "Every engagement runs on shared schedules, documented milestones, and direct access to the senior engineers building your system.",
    summary:
      "No black-box handoffs or bloated layers—each sprint delivers production-hardened code, security headers, and measurable Lighthouse scores.",
    protocolSteps: [
      "Direct communication with principal systems & UI architects",
      "Hardened CSP, HSTS, rate limiting, and XSS sanitization by default",
      "98% on-schedule delivery rate backed by auditable benchmarks",
    ],
    technicalNote: "98% ON-SCHEDULE PRECISION // DIRECT PRINCIPAL ACCESS",
    imageSrc: "/images/principle-04.jpg",
    imageAlt: "Stepped monochrome brutalist concrete monument under high contrast",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];
