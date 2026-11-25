import type { ProjectCategory, ProjectItem } from "@/types";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "ALL",
  "COMMERCIAL",
  "INDUSTRIAL",
  "DIGITAL",
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "monolith-civic-atrium",
    code: "PRJ // 01",
    title: "MONOLITH CIVIC ATRIUM",
    category: "COMMERCIAL",
    location: "CAIRO // ZURICH",
    year: "2026",
    client: "HELVETIA SPATIAL DEVELOPMENT",
    summary:
      "Interactive spatial twin, ticketing engine, and wayfinding web platform for a 42,000 m² cantilevered concrete cultural complex.",
    architecturalBrief:
      "Engineered a zero-latency Next.js platform pairing parametric floorplan inspection with real-time exhibition capacity telemetry and multilingual accessibility.",
    deliverables: [
      "Next.js App Router Spatial Portal",
      "SVG Vector Wayfinding Engine",
      "Edge-Cached Ticketing API",
      "Brutalist Signage & Digital Identity",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.78s" },
      { label: "FLOORPLATE", value: "42,000 m²" },
      { label: "CONVERSION", value: "+64%" },
    ],
    imageSrc: "/images/project-01.jpg",
    imageAlt: "Monochrome brutalist civic atrium with cantilevered concrete beam",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "vortex-logistics-terminal",
    code: "PRJ // 02",
    title: "VORTEX PORT TELEMETRY",
    category: "INDUSTRIAL",
    location: "ALEXANDRIA // ROTTERDAM",
    year: "2026",
    client: "MEDITERRANEAN FREIGHT CORP",
    summary:
      "Mission-critical crane telemetry and automated berth scheduling interface handling 1.4M TEU annually with sub-50ms operator response.",
    architecturalBrief:
      "Replaced legacy desktop SCADA screens with a high-contrast web command system capable of rendering 12,000 live container states without main-thread frame drops.",
    deliverables: [
      "Real-Time Berth Command Matrix",
      "High-Contrast Operator UI Kit",
      "Role-Gated Audit Trail Service",
      "Offline-Resilient Worker Sync",
    ],
    metrics: [
      { label: "THROUGHPUT", value: "1.4M TEU" },
      { label: "INP LATENCY", value: "28ms" },
      { label: "UPTIME SLA", value: "99.99%" },
    ],
    imageSrc: "/images/project-02.jpg",
    imageAlt: "Monochrome industrial concrete terminal vaults in stark light",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "kinetic-grid-os",
    code: "PRJ // 03",
    title: "KINETIC GRID DESIGN OS",
    category: "DIGITAL",
    location: "GLOBAL EDGE",
    year: "2025",
    client: "KINETIC INFRASTRUCTURE GROUP",
    summary:
      "Multi-brand brutalist-geometric design system and documentation architecture unifying 18 engineering subsidiaries on a single codebase.",
    architecturalBrief:
      "Constructed a zero-dependency accessible React primitive library with strict WCAG AAA tokens, automated Lighthouse CI gates, and URL-synced component sandboxes.",
    deliverables: [
      "48 Zero-Dependency UI Primitives",
      "Automated CWV CI Pipeline",
      "URL-Synced Spec Explorer",
      "LLM-Ready Technical Docs (llms.txt)",
    ],
    metrics: [
      { label: "BUNDLE REDUCTION", value: "-58%" },
      { label: "SUBSIDIARIES", value: "18 UNITS" },
      { label: "LIGHTHOUSE", value: "100/100" },
    ],
    imageSrc: "/images/project-03.jpg",
    imageAlt: "Monochrome geometric atrium lightwell perspective",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "axis-commercial-tower",
    code: "PRJ // 04",
    title: "AXIS TOWER LEASING MATRIX",
    category: "COMMERCIAL",
    location: "RIYADH // DUBAI",
    year: "2025",
    client: "AXIS CAPITAL DEVELOPMENTS",
    summary:
      "Interactive 64-story commercial stacking plan, solar-exposure simulator, and institutional investor data room.",
    architecturalBrief:
      "Delivered an instantaneous URL-shareable floorplate filter allowing institutional tenants to evaluate structural column grids, core ratios, and MEP specs in real time.",
    deliverables: [
      "64-Floor Interactive Stacking Matrix",
      "ParamSync Shareable Filter States",
      "Encrypted Investor Data Room",
      "Dynamic Edge OG Cards per Suite",
    ],
    metrics: [
      { label: "PRE-LEASED", value: "91%" },
      { label: "CLS SCORE", value: "0.00" },
      { label: "STORIES", value: "64 LVL" },
    ],
    imageSrc: "/images/project-04.jpg",
    imageAlt: "Monochrome structural high-rise tower grid",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "helios-solar-foundry",
    code: "PRJ // 05",
    title: "HELIOS 900MW FOUNDRY",
    category: "INDUSTRIAL",
    location: "ASWAN // MUNICH",
    year: "2025",
    client: "HELIOS ENERGY SYSTEMS",
    summary:
      "Supervisory array diagnostics and predictive thermal maintenance portal for a utility-scale 900MW photovoltaic complex.",
    architecturalBrief:
      "Designed daylight-legible brutalist telemetry cards and deterministic anomaly workflows engineered for field engineers on ruggedized tablets.",
    deliverables: [
      "Substation Telemetry Portal",
      "Daylight-Legible Contrast System",
      "Predictive Fault Dispatch API",
      "Executive ESG Reporting Engine",
    ],
    metrics: [
      { label: "CAPACITY", value: "900 MW" },
      { label: "FAULT RESPONSE", value: "-43%" },
      { label: "ACCESSIBILITY", value: "100/100" },
    ],
    imageSrc: "/images/project-05.jpg",
    imageAlt: "Monochrome industrial solar truss structure",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "vector-protocol-studio",
    code: "PRJ // 06",
    title: "VECTOR CAD INSPECTOR",
    category: "DIGITAL",
    location: "LONDON // CAIRO",
    year: "2026",
    client: "VECTOR STRUCTURAL LABS",
    summary:
      "Browser-native architectural blueprint review suite with sub-millimeter measurement overlays and deterministic revision diffs.",
    architecturalBrief:
      "Combined Server Components for instant document metadata indexing with GPU-accelerated canvas pan/zoom and zero-jank keyboard shortcuts.",
    deliverables: [
      "Blueprint Diff & Markup Engine",
      "Keyboard-First Review Controls",
      "Cryptographic Spec Permalinks",
      "Enterprise SSO & Rate Limiting",
    ],
    metrics: [
      { label: "REVIEW SPEED", value: "3.4x" },
      { label: "FIRST LOAD JS", value: "< 85KB" },
      { label: "SEO SCORE", value: "100/100" },
    ],
    imageSrc: "/images/project-06.jpg",
    imageAlt: "Monochrome stepped concrete architectural geometry",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];
