import type { ProjectCategory, ProjectItem } from "@/types";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "ALL",
  "WEBSITE DEVELOPMENT",
  "Mobile APP",
  "UI/UX DESIGN",
  "BRANDING & IDENTITY",
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "beehive-corporate-gifting-platform",
    code: "PRJ // 01",
    title: "Beehive",
    category: "WEBSITE DEVELOPMENT",
    location: "CAIRO // KSA",
    year: "2026",
    client: "Beehive",
    summary:
      "B2B digital storefront, custom catalog engine, and bulk quote workflow for a corporate giveaways and branding agency operating across Egypt and Saudi Arabia.",
    architecturalBrief:
      "Engineered a high-speed Next.js commerce platform with segmented regional storefronts (Egypt & KSA), instant B2B quote requests, multi-category gift filtering, and bilingual Arabic/English support.",
    deliverables: [
      "Next.js B2B Commerce & Catalog Platform",
      "Custom Gift & Branding Quote Engine",
      "Regional Storefront Routing (Egypt & KSA)",
      "Arabic / English Localization & Brand System",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.78s" },
      { label: "SKU CATALOG", value: "1,200+" },
      { label: "QUOTE CONVERSION", value: "+64%" },
    ],
    imageSrc: "/images/project-01.png",
    imageAlt: "Monochrome brutalist architectural composition representing modular digital commerce",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "betr-studio-digital-experience",
    code: "PRJ // 02",
    title: "BETR. STUDIO",
    category: "WEBSITE DEVELOPMENT",
    location: "CAIRO // REMOTE",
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
    imageSrc: "/images/project-02.png",
    imageAlt: "Monochrome brutalist 3D architectural render representing interactive digital design",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "a-cup-of-change-b2b-tea-platform",
    code: "PRJ // 03",
    title: "CUP OF CHANGE",
    category: "WEBSITE DEVELOPMENT",
    location: "EGYPT",
    year: "2026",
    client: "Cup of Change",
    summary:
      "B2B tea distribution and corporate hospitality platform exclusively sourcing premium Akbar Tea blends for businesses across Egypt.",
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
    imageSrc: "/images/project-03.jpg",
    imageAlt: "Cup of Change hero interface showcasing artisanal ceramic teapot, wooden tray, and premium Akbar Tea blends in Egypt",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
{
    id: "denty-white-dental-platform",
    code: "PRJ // 04",
    title: "DENTY WHITE",
    category: "WEBSITE DEVELOPMENT",
    location: "EGYPT",
    year: "2026",
    client: "Denty White",
    summary:
      "Modern dental care and teeth whitening web platform showcasing clinical treatments, product solutions, and streamlined patient booking.",
    architecturalBrief:
      "Engineered a clean, responsive Next.js web application deployed on Vercel, combining high-trust medical UI, interactive treatment showcases, and fast appointment/inquiry conversion.",
    deliverables: [
      "Next.js Web Application & Responsive UI",
      "Treatments & Whitening Solutions Showcase",
      "Appointment & Consultation Inquiry Flow",
      "Vercel Edge Deployment & SEO Optimization",
    ],
    metrics: [
      { label: "LCP SPEED", value: "0.75s" },
      { label: "LIGHTHOUSE", value: "99/100" },
      { label: "BOOKING RATE", value: "+62%" },
    ],
    imageSrc: "/images/project-04.png",
    imageAlt: "Denty White modern dental care and teeth whitening digital platform interface",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];
