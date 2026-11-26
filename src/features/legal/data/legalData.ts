export interface LegalClause {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface LegalDocumentData {
  readonly code: string;
  readonly lastUpdated: string;
  readonly title: string;
  readonly subtitle: string;
  readonly alternateLink: {
    readonly label: string;
    readonly href: string;
  };
  readonly clauses: readonly LegalClause[];
}

export const PRIVACY_POLICY_DATA: LegalDocumentData = {
  code: "DOC // PRIV-2026",
  lastUpdated: "NOVEMBER 25, 2026",
  title: "PRIVACY POLICY",
  subtitle:
    "HOW PIXELS COLLECTS, PROTECTS, AND PROCESSES PROJECT BRIEF TELEMETRY AND STUDIO COMMUNICATIONS.",
  alternateLink: {
    label: "READ TERMS & CONDITIONS ->",
    href: "/terms",
  },
  clauses: [
    {
      id: "data-collection",
      index: "01",
      title: "INFORMATION WE COLLECT",
      paragraphs: [
        "PIXELS Digital Engineering & Creative Studio collects strictly the minimal business contact and technical project information voluntarily submitted by prospective clients, partners, and applicants through our quote dispatch drawer or direct correspondence.",
        "We do not deploy invasive third-party advertising trackers, behavioral fingerprinting scripts, or cross-site marketing pixels.",
      ],
      bullets: [
        "Identity & Contact Coordinates: Full name, corporate email address, phone number, and organization name.",
        "Project Specification Data: Selected engineering discipline, estimated investment bracket, and technical brief details.",
        "Security & Rate-Limiting Telemetry: Transient IP sliding-window counters used exclusively to prevent automated spam and abuse on /api/contact.",
      ],
    },
    {
      id: "purpose-of-processing",
      index: "02",
      title: "HOW WE USE SUBMITTED DATA",
      paragraphs: [
        "All submitted information is processed solely to evaluate architectural and digital engineering inquiries, prepare technical proposals, schedule principal consultations, and fulfill contractual obligations.",
      ],
      bullets: [
        "Responding to project quote requests and RFPs within 24 hours.",
        "Maintaining cryptographic reference logs (PXL-XXXXXX) for inquiry tracking.",
        "Protecting studio endpoints against Cross-Site Scripting (XSS), automated bots, and denial-of-service attempts.",
      ],
    },
    {
      id: "security-governance",
      index: "03",
      title: "SECURITY ARCHITECTURE & ENCRYPTION",
      paragraphs: [
        "PIXELS enforces enterprise-grade transport and application security across every route and API endpoint by default.",
      ],
      bullets: [
        "HTTP Strict Transport Security (HSTS) with TLS encryption in transit.",
        "Strict Content-Security-Policy (CSP), X-Frame-Options: DENY, and X-Content-Type-Options: nosniff.",
        "Server-side Zod schema validation and strict HTML/XSS character sanitization before payload handling.",
      ],
    },
    {
      id: "data-retention",
      index: "04",
      title: "RETENTION & THIRD-PARTY DISCLOSURE",
      paragraphs: [
        "PIXELS never sells, rents, or trades client contact records or confidential architectural briefs to third parties. Project inquiries are retained only for the duration required to conduct business discussions or comply with applicable statutory accounting and legal obligations.",
        "Infrastructure hosting and edge delivery providers process encrypted traffic strictly under data-processing agreements compliant with international privacy standards.",
      ],
    },
    {
      id: "your-rights",
      index: "05",
      title: "CLIENT RIGHTS & DIRECT PRIVACY CONTACT",
      paragraphs: [
        "You may request access to, correction of, or permanent deletion of any inquiry data associated with your email address or organization at any time by contacting our engineering desk directly.",
        "Direct Privacy & Data Governance Desk: PIXLES.INQUIRY@GMAIL.COM | +201017244898 | +201011654789.",
      ],
    },
  ],
};

export const TERMS_CONDITIONS_DATA: LegalDocumentData = {
  code: "DOC // TRMS-2026",
  lastUpdated: "NOVEMBER 25, 2026",
  title: "TERMS & CONDITIONS",
  subtitle:
    "OPERATIONAL TERMS GOVERNING ACCESS TO THE PIXELS DIGITAL PLATFORM, INTELLECTUAL PROPERTY, AND STUDIO ENGAGEMENTS.",
  alternateLink: {
    label: "READ PRIVACY POLICY ->",
    href: "/privacy-policy",
  },
  clauses: [
    {
      id: "acceptance-of-terms",
      index: "01",
      title: "ACCEPTANCE & PLATFORM ACCESS",
      paragraphs: [
        "By accessing or using the PIXELS website, technical dossiers, or project inquiry endpoints, you agree to comply with these Terms & Conditions and all applicable laws and regulations.",
        "Unauthorized automated scraping that abuses server rate limits, attempts to bypass security headers, or probes API endpoints is strictly prohibited.",
      ],
    },
    {
      id: "intellectual-property",
      index: "02",
      title: "INTELLECTUAL PROPERTY & BRAND GEOMETRY",
      paragraphs: [
        "All architectural design systems, custom geometric monograms, wireframe schematics, source code structures, case study narratives, and visual assets displayed on this site are the exclusive intellectual property of PIXELS Digital Engineering & Creative Studio unless otherwise attributed.",
      ],
      bullets: [
        "No part of the PIXELS Brutalist-Geometric identity or bespoke SVG marks may be reproduced or redistributed as a commercial template.",
        "Client trademarks and project metrics referenced in portfolio dossiers remain the property of their respective owners.",
      ],
    },
    {
      id: "project-proposals",
      index: "03",
      title: "QUOTES, BRIEFS & COMMERCIAL ENGAGEMENTS",
      paragraphs: [
        "Submitting a project brief through the PIXELS Contact Drawer initiates a preliminary technical evaluation and does not constitute a binding engineering contract until a formal Statement of Work (SOW) and Master Services Agreement (MSA) are executed by both parties.",
      ],
      bullets: [
        "Scope, deliverables, Core Web Vitals benchmarks, and payment milestones are defined explicitly per signed SOW.",
        "Confidential technical documentation shared during discovery is protected under mutual non-disclosure obligations.",
      ],
    },
    {
      id: "warranties-liability",
      index: "04",
      title: "SYSTEM RELIABILITY & LIMITATION OF LIABILITY",
      paragraphs: [
        "While PIXELS engineers this platform to strict 100/100 performance and security standards, public website content is provided on an 'as-is' informational basis without implied warranties regarding uninterrupted availability.",
        "To the maximum extent permitted by law, PIXELS shall not be liable for indirect, incidental, or consequential damages arising from reliance on general informational materials published on this site.",
      ],
    },
    {
      id: "governing-law",
      index: "05",
      title: "GOVERNING LAW & OFFICIAL COMMUNICATIONS",
      paragraphs: [
        "Any disputes relating to website access or pre-contractual inquiries shall be resolved amicably through direct principal negotiation before formal legal proceedings under applicable commercial jurisdiction.",
        "Official Legal & Operations Desk: PIXLES.INQUIRY@GMAIL.COM | +201017244898 | +201011654789.",
      ],
    },
  ],
};
