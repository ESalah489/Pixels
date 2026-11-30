import {
  FAQ_LIST,
  FOUNDERS_LIST,
  SERVICES_LIST,
} from "@/features/home/data/studioData";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";
import { SITE_CONFIG } from "@/utils/seo";

/**
 * Server-only JSON-LD builder (kept out of seo.ts so client components that import
 * SITE_CONFIG never pull the founders / FAQ / projects datasets into their bundle).
 */

const ORG_ID = `${SITE_CONFIG.url}/#organization`;
const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
const WEBPAGE_ID = `${SITE_CONFIG.url}/#webpage`;

function toAbsolute(path: string): string {
  return path.startsWith("http") ? path : `${SITE_CONFIG.url}${path}`;
}

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bUi\/Ux\b/g, "UI/UX")
    .replace(/\bAnd\b/g, "and");
}

function toSentenceCase(value: string): string {
  const lower = value.toLowerCase().replace(/\bip\b/g, "IP");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function buildStructuredDataJson(): string {
  const personId = (id: string): string => `${SITE_CONFIG.url}/#${id}`;

  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          "@type": "ImageObject",
          url: toAbsolute("/icon-512.png"),
          width: 512,
          height: 512,
        },
        image: toAbsolute("/og-image.png"),
        description: SITE_CONFIG.description,
        slogan: "Building with precision. Delivering with confidence.",
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phones[0],
        foundingDate: SITE_CONFIG.foundingYear,
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "AdministrativeArea", name: "Middle East and North Africa" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        knowsAbout: [
          "Web development",
          "Mobile app development",
          "E-commerce development",
          "UI/UX design",
          "Brand identity design",
          "Next.js",
          "React",
          "Software architecture",
        ],
        founder: FOUNDERS_LIST.map((founder) => ({
          "@id": personId(founder.id),
        })),
        contactPoint: SITE_CONFIG.phones.map((telephone) => ({
          "@type": "ContactPoint",
          telephone,
          email: SITE_CONFIG.email,
          contactType: "sales",
          areaServed: ["EG", "SA", "AE", "KW", "QA", "MENA"],
          availableLanguage: ["English", "Arabic"],
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "PIXELS Digital Services",
          itemListElement: SERVICES_LIST.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: toTitleCase(service.title),
              description: service.description,
              provider: { "@id": ORG_ID },
            },
          })),
        },
      },
      ...FOUNDERS_LIST.map((founder) => ({
        "@type": "Person",
        "@id": personId(founder.id),
        name: toTitleCase(founder.name),
        jobTitle: toTitleCase(founder.role),
        description: founder.bio,
        telephone: founder.phone,
        worksFor: { "@id": ORG_ID },
        ...(founder.githubUrl ? { sameAs: [founder.githubUrl] } : {}),
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.legalName,
        description: SITE_CONFIG.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": WEBPAGE_ID,
        url: SITE_CONFIG.url,
        name: "PIXELS | Software Development & Digital Engineering Studio",
        description: SITE_CONFIG.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: toAbsolute("/og-image.png"),
        },
        breadcrumb: { "@id": `${SITE_CONFIG.url}/#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_CONFIG.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: FAQ_LIST.map((faq) => ({
          "@type": "Question",
          name: toSentenceCase(faq.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_CONFIG.url}/#projects`,
        name: "Selected PIXELS Projects",
        itemListElement: FEATURED_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: toTitleCase(project.title),
            description: project.summary,
            image: toAbsolute(project.imageSrc),
            dateCreated: project.year,
            creator: { "@id": ORG_ID },
            ...(project.demoUrl ? { url: project.demoUrl } : {}),
          },
        })),
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}
