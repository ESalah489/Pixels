import type { ProjectCategory, ProjectItem } from "@/types";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "ALL",
  "WEBSITE DEVELOPMENT",
  "SAAS DASHBOARD",
  "UI/UX DESIGN",
  "BRANDING & IDENTITY",
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "beehive-corporate-gifting-platform",
    code: "PRJ // 04",
    title: "Beehive",
    category: "WEBSITE DEVELOPMENT",
    location: "REGIONAL // GCC",
    year: "2026",
    client: "Beehive",
    summary:
      "B2B digital storefront, custom catalog engine, and bulk quote workflow for a corporate giveaways and branding agency operating across the MENA and GCC region.",
    architecturalBrief:
      "Engineered a high-speed Next.js commerce platform with segmented regional storefronts (MENA & GCC), instant B2B quote requests, multi-category gift filtering, and bilingual Arabic/English support.",
    deliverables: [
      "Next.js B2B Commerce & Catalog Platform",
      "Custom Gift & Branding Quote Engine",
      "Regional Storefront Routing (MENA & GCC)",
      "Arabic / English Localization & Brand System",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.78s" },
      { label: "SKU CATALOG", value: "1,200+" },
      { label: "QUOTE CONVERSION", value: "+64%" },
    ],
    imageSrc: "/images/Projects/project-01.webp",
    imageAlt: "Monochrome brutalist architectural composition representing modular digital commerce",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://beehivegifts.com/",
  },
  {
    id: "dinamo-travel-mobility-platform",
    code: "PRJ // 01",
    title: "DINAMO",
    category: "WEBSITE DEVELOPMENT",
    location: "MOBILITY // MENA",
    year: "2026",
    client: "Dinamo Travel & Mobility",
    summary:
      "Smart intercity mobility, airport transfer, and travel platform featuring dynamic route calculations, instant booking flows, and high-performance Next.js web architecture.",
    architecturalBrief:
      "Engineered a high-speed travel and passenger transport web platform using Next.js, React 19, and Tailwind CSS, delivering instant route calculations, smooth touch navigation, and automated booking workflows.",
    deliverables: [
      "Next.js & React 19 Production Platform",
      "Intercity & Airport Transfer Booking Flow",
      "Real-Time Trip Route & Cost Calculator",
      "High-Performance Edge Architecture",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.72s" },
      { label: "TOUCH LATENCY", value: "< 16ms" },
      { label: "BOOKING SPEED", value: "3-STEP" },
    ],
    imageSrc: "/images/Projects/project-05.webp",
    imageAlt: "Dinamo smart travel and intercity transport booking application interface",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://dinamo-app.com/",
  },
  {
    id: "almaabar-travels-cross-border-platform",
    code: "PRJ // 02",
    title: "ALMAABAR TRAVELS",
    category: "WEBSITE DEVELOPMENT",
    location: "JORDAN // SYRIA",
    year: "2026",
    client: "Almaabar Travels // سفريات المعبر",
    summary:
      "Cross-border passenger transportation and travel logistics platform connecting Jordan and Syria with instant dynamic pricing, airport express transfers, and WhatsApp-first booking.",
    architecturalBrief:
      "Engineered a high-performance Next.js 16 App Router platform with React 19, Tailwind CSS v4, and Arabic RTL typography, featuring dynamic shared/private seat pricing, Jaber/Nassib border clearance coordination, and instant WhatsApp deep-link conversion.",
    deliverables: [
      "Next.js 16 App Router & React 19 Web Platform",
      "Dynamic Cross-Border Booking & Pricing Engine",
      "WhatsApp-First Deep-Link Conversion Flow",
      "Bilingual Arabic (RTL) / English Architecture",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.68s" },
      { label: "BOOKING CONV.", value: "+74%" },
      { label: "CROSS-BORDER", value: "JOR // SYR" },
    ],
    imageSrc: "/images/Projects/project-06.webp",
    imageAlt: "Almaabar Travels cross-border transport and logistics booking platform interface",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://almaabartravel.com/",
  },
  {
    id: "betr-studio-digital-experience",
    code: "PRJ // 05",
    title: "BETR. STUDIO",
    category: "WEBSITE DEVELOPMENT",
    location: "GLOBAL // REMOTE",
    year: "2026",
    client: "Betr. Studio",
    summary:
      "Interactive digital portfolio and creative studio platform crafted to deliver engaging, intuitive, and memorable web experiences.",
    architecturalBrief:
      "Engineered a motion-driven Next.js & Vercel showcase pairing fluid micro-interactions and responsive typography with zero-jank 60fps rendering across desktop and mobile devices.",
    deliverables: [
      "Interactive Studio Web Platform",
      "Custom Motion & Micro-Interaction System",
      "Responsive Design & Component Kit",
      "Vercel Edge Deployment & Performance Tuning",
    ],
    metrics: [
      { label: "LIGHTHOUSE", value: "99/100" },
      { label: "FRAME RATE", value: "60 FPS" },
      { label: "AVG. SESSION", value: "+58%" },
    ],
    imageSrc: "/images/Projects/project-02.webp",
    imageAlt: "Monochrome brutalist 3D architectural render representing interactive digital design",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://betr-studio.vercel.app/",
  },
  {
    id: "media-edge-group-portfolios",
    code: "PRJ // 03",
    title: "MEDIA EDGE GROUP",
    category: "WEBSITE DEVELOPMENT",
    location: "STUDIO // CLIENT @ DINAMO",
    year: "2026",
    client: "Media Edge Group Studios",
    summary:
      "Suite of 4 modern portfolio websites developed for leading motion graphics & VFX studio Media Edge Group, featuring centralized CMS dynamic reels, artist showcases, and smooth 60fps animations.",
    architecturalBrief:
      "Engineered 4 production-ready, content-driven portfolio websites (Media Edge Group, Shero Moneer, Proxy Media Studio, Peter R. Abdallah) using Next.js 16 App Router, React 19, Tailwind CSS v4, TanStack Query, and centralized CMS content integration.",
    deliverables: [
      "4 Production-Ready VFX & Motion Portfolios",
      "Next.js 16 App Router & Central CMS Pipeline",
      "Dynamic Video Showcases & Showreel Players",
      "Full SEO Architecture & Structured JSON-LD",
    ],
    metrics: [
      { label: "PORTFOLIOS", value: "4 SITES" },
      { label: "FRAME RATE", value: "60 FPS" },
      { label: "PERFORMANCE", value: "98/100" },
    ],
    imageSrc: "/images/Projects/project-07.webp",
    imageAlt: "Media Edge Group 4 modern motion graphics and visual effects studio portfolio websites",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://mediaedgegroup.com/",
  },
  {
    id: "a-cup-of-change-b2b-tea-platform",
    code: "PRJ // 06",
    title: "CUP OF CHANGE",
    category: "WEBSITE DEVELOPMENT",
    location: "REGIONAL // B2B",
    year: "2026",
    client: "Cup of Change",
    summary:
      "B2B tea distribution and corporate hospitality platform exclusively sourcing premium Akbar Tea blends for businesses.",
    architecturalBrief:
      "Engineered a bilingual (EN/AR) Next.js App Router platform featuring curated tea blend catalogs, manufacturing and certification showcases, and direct B2B inquiry flows.",
    deliverables: [
      "Next.js App Router B2B Web Platform",
      "Bilingual EN / AR Localization System",
      "Manufacturing & Certifications Showcase",
      "Premium Tea Blends Catalog & Inquiry Flow",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.82s" },
      { label: "LANGUAGES", value: "EN // AR" },
      { label: "B2B INQUIRIES", value: "+54%" },
    ],
    imageSrc: "/images/Projects/project-03.webp",
    imageAlt: "Cup of Change hero interface showcasing artisanal ceramic teapot, wooden tray, and premium Akbar Tea blends",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
    demoUrl: "https://cupofchange.com",
  },
  // {
  //   id: "denty-white-dental-platform",
  //   code: "PRJ // 07",
  //   title: "DENTY WHITE",
  //   category: "MOBILE APPS",
  //   location: "DIGITAL // MOBILE",
  //   year: "2026",
  //   client: "Denty White",
  //   summary:
  //     "Modern dental care and teeth whitening mobile application and web portal showcasing clinical treatments, product solutions, and streamlined patient booking.",
  //   architecturalBrief:
  //     "Engineered a cross-platform mobile app and responsive web application deployed on Vercel, combining high-trust medical UI, interactive treatment showcases, and fast appointment/inquiry conversion.",
  //   deliverables: [
  //     "Mobile Booking Application (iOS & Android)",
  //     "Next.js Web Application & Responsive UI",
  //     "Treatments & Whitening Solutions Showcase",
  //     "Direct Patient Consultation Inquiry Flow",
  //   ],
  //   metrics: [
  //     { label: "LCP SPEED", value: "0.75s" },
  //     { label: "LIGHTHOUSE", value: "99/100" },
  //     { label: "BOOKING RATE", value: "+62%" },
  //   ],
  //   imageSrc: "/images/Projects/project-04.png",
  //   imageAlt: "Denty White modern dental care and teeth whitening digital platform interface",
  //   blurDataURL: MONOCHROME_BLUR_DATA_URL,
  //   demoUrl: "https://dentywhite.com",
  // },
];
