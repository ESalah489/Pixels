import type { PrincipleItem, ServiceItem, StatMetric } from "@/types";

// Compact monochrome architectural blur placeholder (16x9 neutral concrete gradient)
export const MONOCHROME_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAeEAACAQQDAQAAAAAAAAAAAAABAgADBAUSESExgf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwClXPrTuaoUu6jlQNDr771J4K8taF6qs7KpQjZxwB9iIH//2Q==";


export const STATS_METRICS: readonly StatMetric[] = [
  {
    id: "stat-projects",
    index: "01",
    numericTarget: 3,
    suffix: "+",
    label: "PROJECTS DELIVERED",
    sublabel: "DIGITAL SOLUTIONS BUILT FOR BUSINESSES",
  },
  {
    id: "stat-experience",
    index: "02",
    numericTarget: 3,
    suffix: "+",
    label: "YEARS OF EXPERIENCE",
    sublabel: "DESIGN & DEVELOPMENT EXPERTISE",
  },
  {
    id: "stat-products",
    index: "03",
    numericTarget: 4,
    suffix: "+",
    label: "DIGITAL PRODUCTS",
    sublabel: "WEBSITES & MOBILE APPLICATIONS",
  },
  {
    id: "stat-branding",
    index: "04",
    numericTarget: 3,
    suffix: "+",
    label: "BRAND IDENTITIES",
    sublabel: "LOGO DESIGN & VISUAL EXPERIENCES",
  },
];


export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: "srv-web-development",
    index: "01",
    tag: "SYS.01 // WEB DEVELOPMENT",
    title: "WEB DEVELOPMENT",
    description:
      "From corporate websites and high-converting landing pages to complex e-commerce platforms, custom web applications, and scalable SaaS products — engineered for performance, usability, and growth.",
    specs: [
      "REACT & NEXT.JS ECOSYSTEMS",
      "RESPONSIVE WEB ARCHITECTURE",
      "SCALABLE API INTEGRATION",
    ],
    wireframe: "web",
    featured: true,
  },
  {
    id: "srv-mobile-development",
    index: "02",
    tag: "SYS.02 // MOBILE ENGINEERING",
    title: "MOBILE APP DEVELOPMENT",
    description:
      "Transforming ideas into intuitive mobile experiences through cross-platform and native development, delivering functional applications tailored to business needs and user expectations.",
    specs: [
      "REACT NATIVE & FLUTTER",
      "NATIVE IOS & ANDROID",
      "CROSS-PLATFORM EXPERIENCES",
    ],
    wireframe: "mobile",
  },
  {
    id: "srv-brand-identity",
    index: "03",
    tag: "SYS.03 // BRAND IDENTITY",
    title: "BRANDING & VISUAL IDENTITY",
    description:
      "Building distinctive brand identities through strategic logo design, typography, color systems, brand guidelines, and cohesive visual assets that make businesses recognizable.",
    specs: [
      "LOGO & BRAND IDENTITY",
      "TYPOGRAPHY & COLOR SYSTEMS",
      "BRAND GUIDELINES & ASSETS",
    ],
    wireframe: "branding",
  },
  {
    id: "srv-uiux-design",
    index: "04",
    tag: "SYS.04 // PRODUCT DESIGN",
    title: "UI/UX DESIGN",
    description:
      "Designing meaningful digital experiences through user research, intuitive user flows, detailed wireframes, high-fidelity interfaces, and interactive prototypes.",
    specs: [
      "UX RESEARCH & USER FLOWS",
      "HIGH-FIDELITY UI DESIGN",
      "PROTOTYPING & DESIGN SYSTEMS",
    ],
    wireframe: "uiux",
  },
];


export const PRINCIPLES_LIST: readonly PrincipleItem[] = [
  {
    id: "prc-01",
    index: "01",
    code: "PRINCIPLE 01 // BRAND & PURPOSE",
    title: "BRANDING AND PURPOSE FIRST",
    leftHeadline: "STRONG BRANDING GIVES EVERY PRODUCT A CLEAR IDENTITY.",
    leftDescription:
      "At PIXELS, we start with brand strategy and business purpose before writing a single line of code. We shape distinct visual identities and clear positioning so your product stands out and speaks directly to your audience.",
    summary:
      "From brand voice and visual identity to product direction, we align every decision with your business goals so your brand feels memorable, cohesive, and built to last.",
    protocolSteps: [
      "Defining brand identity, tone, and core value proposition",
      "Aligning visual direction with target audience and market goals",
      "Creating a cohesive foundation for web, mobile, and product touchpoints",
    ],
    technicalNote:
      "BRAND IDENTITY // VISUAL POSITIONING // PURPOSE-LED STRATEGY",
    imageSrc: "/images/principle-01.jpg",
    imageAlt:
      "Minimalist geometric composition representing brand identity and strategic foundation",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-02",
    index: "02",
    code: "PRINCIPLE 02 // UI/UX & PRODUCT DESIGN",
    title: "INTUITIVE UI/UX IN EVERY DETAIL",
    leftHeadline: "THOUGHTFUL INTERFACES THAT MAKE COMPLEX FLOWS EFFORTLESS.",
    leftDescription:
      "Great UI/UX turns user needs into clear, intuitive journeys. We design structured wireframes, scalable design systems, and clean interfaces across web and mobile that feel natural from the first tap or click.",
    summary:
      "Every screen, component, and interaction is crafted for usability, accessibility, and visual consistency—bridging aesthetic polish with practical product workflows.",
    protocolSteps: [
      "User flows, wireframes, and interactive UI/UX prototypes",
      "Scalable design systems, typography, and component libraries",
      "Consistent interfaces across web apps, mobile apps, and responsive screens",
    ],
    technicalNote:
      "UI/UX SYSTEMS // USER FLOWS // RESPONSIVE INTERFACES",
    imageSrc: "/images/principle-02.jpg",
    imageAlt:
      "Minimalist structured grid representing UI/UX layout hierarchy and precision",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-03",
    index: "03",
    code: "PRINCIPLE 03 // WEB & APP ENGINEERING",
    title: "SCALABLE WEBSITES AND APPS",
    leftHeadline: "RELIABLE SOFTWARE ENGINEERING BUILT FOR SPEED AND GROWTH.",
    leftDescription:
      "We turn design systems into fast, maintainable websites and mobile/web applications. Using modern engineering practices and clean architecture, we build products ready to scale with your users and features.",
    summary:
      "Whether launching a marketing website, a web platform, or a full-featured app, we prioritize performance, clean code, and long-term technical stability.",
    protocolSteps: [
      "Modern front-end and back-end architecture for web and apps",
      "Clean, modular, and maintainable codebases built to scale",
      "Performance optimization, reliability, and smooth integrations",
    ],
    technicalNote:
      "WEB & APP DEVELOPMENT // CLEAN ARCHITECTURE // SCALABLE PERFORMANCE",
    imageSrc: "/images/principle-03.jpg",
    imageAlt:
      "Minimalist modular blocks representing scalable software architecture and growth",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-04",
    index: "04",
    code: "PRINCIPLE 04 // COLLABORATION & LAUNCH",
    title: "FROM CONCEPT TO PRODUCTION LAUNCH",
    leftHeadline: "BUILT TOGETHER FROM IDEA TO LIVE PRODUCT.",
    leftDescription:
      "We work side by side with founders and teams from discovery and branding through UI/UX, development, and launch. Clear milestones and transparent iteration keep every release focused and on track.",
    summary:
      "Every stage—from initial concept and prototypes to QA, deployment, and post-launch growth—is structured for clarity, momentum, and confident delivery.",
    protocolSteps: [
      "Clear roadmaps, milestones, and collaborative design-to-dev handoffs",
      "Iterative feedback across branding, UI/UX, and software builds",
      "Smooth testing, launch execution, and post-release support",
    ],
    technicalNote:
      "COLLABORATIVE WORKFLOW // ITERATIVE DELIVERY // PRODUCTION LAUNCH",
    imageSrc: "/images/principle-04.jpg",
    imageAlt:
      "Minimalist aligned forms representing collaboration and launch readiness",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];
