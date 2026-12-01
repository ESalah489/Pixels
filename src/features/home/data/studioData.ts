import type {
  FaqItem,
  FounderItem,
  PrincipleItem,
  ServiceItem,
  StatMetric,
} from "@/types";

// Compact monochrome architectural blur placeholder (16x9 neutral concrete gradient)
export const MONOCHROME_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAeEAACAQQDAQAAAAAAAAAAAAABAgADBAUSESExgf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwClXPrTuaoUu6jlQNDr771J4K8taF6qs7KpQjZxwB9iIH//2Q==";


export const STATS_METRICS: readonly StatMetric[] = [
  {
    id: "stat-projects",
    index: "01",
    numericTarget: 7,
    suffix: "+",
    label: "PROJECTS DELIVERED",
    sublabel: "SCALABLE DIGITAL SOLUTIONS",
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
    id: "stat-execution",
    index: "03",
    numericTarget: 100,
    suffix: "%",
    label: "FOUNDER-LED EXECUTION",
    sublabel: "ZERO MIDDLEMEN & OUTSOURCING",
  },
  {
    id: "stat-response",
    index: "04",
    numericTarget: 24,
    suffix: "h",
    label: "INQUIRY RESPONSE SLA",
    sublabel: "TECHNICAL BRIEF REVIEW",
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
    imageSrc: "/images/principle-01.webp",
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
    imageSrc: "/images/principle-02.webp",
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
    imageSrc: "/images/principle-03.webp",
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
    imageSrc: "/images/principle-04.webp",
    imageAlt:
      "Minimalist aligned forms representing collaboration and launch readiness",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];

export const STUDIO_DIRECT_CHANNELS = {
  whatsappPrimaryUrl:
    "https://wa.me/201011654789?text=Hello%20PIXELS%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20new%20tech%20%2F%20digital%20project.",
  whatsappSecondaryUrl:
    "https://wa.me/201017244898?text=Hello%20PIXELS%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20new%20tech%20%2F%20digital%20project.",
  discoveryCallUrl:
    "https://wa.me/201011654789?text=Hello%20PIXELS%20Tech%2C%20I%20would%20like%20to%20schedule%20a%2015-minute%20Discovery%20Call%20for%20our%20upcoming%20project.",
} as const;

export const FOUNDERS_LIST: readonly FounderItem[] = [
  {
    id: "founder-ahmed",
    index: "01",
    code: "PRINCIPAL // 01 — SYSTEMS & ARCHITECTURE",
    name: "AHMED MOSTAFA ABDELAZEEM",
    role: "CO-FOUNDER & LEAD SOFTWARE ARCHITECT",
    focusTag: "ARCH.01 // FULL-STACK & INTERACTIVE SYSTEMS",
    bio: "Directing enterprise web architecture, high-frequency Next.js platforms, and GPU-composited interactive systems engineered for 100/100 Core Web Vitals and long-term scalability.",
    specs: [
      "NEXT.JS & REACT ARCHITECTURE",
      "GSAP & INTERACTIVE MOTION",
      "SCALABLE FULL-STACK SYSTEMS",
      "PERFORMANCE & SECURITY AUDITS",
    ],
    metrics: [
      { label: "CORE STACK", value: "NEXT // TS" },
      { label: "CWV TARGET", value: "100 / 100" },
      { label: "EXECUTION", value: "PRINCIPAL" },
    ],
    phone: "+201011654789",
    whatsappUrl:
      "https://wa.me/201011654789?text=Hello%20Eng.%20Ahmed%2C%20I%27m%20reaching%20out%20from%20the%20PIXELS%20website%20regarding%20a%20project.",
    githubUrl: "https://github.com/3b3zeem",
    featured: true,
  },
  {
    id: "founder-ebrahim",
    index: "02",
    code: "PRINCIPAL // 02 — PRODUCT & ENGINEERING",
    name: "EBRAHIM SALAH",
    role: "CO-FOUNDER & PRODUCT SYSTEMS ENGINEER",
    focusTag: "ARCH.02 // PRODUCT, MOBILE & UI/UX SYSTEMS",
    bio: "Leading end-to-end product engineering, cross-platform mobile applications, brutalist-geometric design systems, and seamless API integrations from initial blueprint to production launch.",
    specs: [
      "WEB & MOBILE APPLICATIONS",
      "UI/UX & DESIGN SYSTEMS",
      "API & CLOUD INFRASTRUCTURE",
      "PRODUCT STRATEGY & DELIVERY",
    ],
    metrics: [
      { label: "PLATFORMS", value: "WEB // APP" },
      { label: "UPTIME SLA", value: "99.9%" },
      { label: "EXECUTION", value: "PRINCIPAL" },
    ],
    phone: "+201017244898",
    whatsappUrl:
      "https://wa.me/201017244898?text=Hello%20Eng.%20Ebrahim%2C%20I%27m%20reaching%20out%20from%20the%20PIXELS%20website%20regarding%20a%20project.",
    githubUrl: "https://github.com/ESalah489",
    featured: false,
  },
];

export const FAQ_LIST: readonly FaqItem[] = [
  {
    id: "faq-01",
    index: "01",
    code: "PROTOCOL 01 // TIMELINE & VELOCITY",
    question: "HOW LONG DOES IT TAKE TO ENGINEER AND LAUNCH A PROJECT?",
    answer:
      "Standard business websites and high-converting landing pages launch within 2 to 4 weeks. Complex mobile applications, custom web platforms, and e-commerce ecosystems typically require 1 to 2 months (4 to 8 weeks) — broken down into weekly verifiable sprint milestones.",
    deliverablesTag: "2 WEEKS – 2 MONTHS // WEEKLY SPRINT DEMOS",
    slaHighlight: "ON-SCHEDULE DELIVERY GUARANTEE",
    leftHeadline: "RAPID SPRINT VELOCITY. PREDICTABLE LAUNCH DATES.",
    leftSummary:
      "Every project is divided into weekly interactive staging releases so you can test live progress in real time — never waiting months in the dark for a reveal.",
    leftMetrics: [
      { label: "WEBSITES & LANDING PAGES", value: "2–4 WEEKS" },
      { label: "MOBILE APPS & SYSTEMS", value: "1–2 MONTHS" },
    ],
  },
  {
    id: "faq-02",
    index: "02",
    code: "PROTOCOL 02 // COMMERCIAL STRUCTURE",
    question: "HOW DO CONTRACTING AND MILESTONE PAYMENTS WORK?",
    answer:
      "Every engagement runs on a transparent milestone-based structure: 40% upon architectural kickoff and wireframing, 30% upon interactive staging approval, and 30% upon final QA verification and production deployment. Zero hidden retainers or surprise fees.",
    deliverablesTag: "40 / 30 / 30 MILESTONE SPLIT",
    slaHighlight: "FIXED-SCOPE TRANSPARENCY",
    leftHeadline: "TRANSPARENT CONTRACTS. MILESTONE-TIED PAYMENTS.",
    leftSummary:
      "You only release stage payments after reviewing and approving tangible engineering milestones on our live staging environment. Zero hidden retainers.",
    leftMetrics: [
      { label: "PAYMENT SCHEDULE", value: "40 / 30 / 30" },
      { label: "COST OVERRUNS", value: "0% FIXED" },
    ],
  },
  {
    id: "faq-03",
    index: "03",
    code: "PROTOCOL 03 // IP & SOURCE OWNERSHIP",
    question: "DO WE OWN 100% OF THE SOURCE CODE, DESIGN FILES, AND IP?",
    answer:
      "Yes — 100%. Upon project completion, your company receives full intellectual property rights, clean Git repositories, Figma design systems, deployment pipelines, and domain/cloud credentials with zero vendor lock-in.",
    deliverablesTag: "FULL GIT & FIGMA HANDOFF",
    slaHighlight: "100% CLIENT IP OWNERSHIP",
    leftHeadline: "100% YOUR CODE, YOUR FIGMA, YOUR INFRASTRUCTURE.",
    leftSummary:
      "We build on clean, self-documented modular architectures and transfer complete Git repositories, Figma tokens, and cloud keys directly to your organization.",
    leftMetrics: [
      { label: "CLIENT IP RIGHTS", value: "100% OWNED" },
      { label: "VENDOR LOCK-IN", value: "ZERO (0%)" },
    ],
  },
  {
    id: "faq-04",
    index: "04",
    code: "PROTOCOL 04 // POST-LAUNCH SLA & SCALE",
    question: "DO YOU PROVIDE POST-LAUNCH SUPPORT, MAINTENANCE, AND SCALING?",
    answer:
      "Every production release includes a complimentary 30-day post-launch warranty covering bug fixes, performance tuning, and team onboarding. For growing platforms, we offer dedicated monthly engineering SLAs for continuous feature development and monitoring.",
    deliverablesTag: "30-DAY WARRANTY + OPTIONAL SLA",
    slaHighlight: "DIRECT FOUNDER SUPPORT DESK",
    leftHeadline: "30-DAY FREE WARRANTY & LONG-TERM SCALING SLA.",
    leftSummary:
      "Launch is just the beginning. We monitor Core Web Vitals, server uptime, and security post-release with a complimentary 30-day engineering warranty.",
    leftMetrics: [
      { label: "FREE WARRANTY", value: "30 DAYS" },
      { label: "RESPONSE SLA", value: "< 2 HOURS" },
    ],
  },
  {
    id: "faq-05",
    index: "05",
    code: "PROTOCOL 05 // DIRECT FOUNDER ACCESS",
    question: "WHO WILL ACTUALLY DESIGN AND CODE OUR PRODUCT?",
    answer:
      "You work directly with PIXELS co-founders from day one. We do not hand off your project to junior account managers or outsource development — every architectural decision, UI screen, and code commit is engineered by the founding principals.",
    deliverablesTag: "100% PRINCIPAL-LED ENGINEERING",
    slaHighlight: "ZERO OUTSOURCING POLICY",
    leftHeadline: "DIRECT CO-FOUNDER EXECUTION FROM DAY ONE.",
    leftSummary:
      "No account managers translating your vision, and zero outsourced code. You communicate directly with the two founding engineers building your product.",
    leftMetrics: [
      { label: "EXECUTION TEAM", value: "CO-FOUNDERS" },
      { label: "OUTSOURCING", value: "ZERO (0%)" },
    ],
  },
];
