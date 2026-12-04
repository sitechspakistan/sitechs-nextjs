// Single source for SEO: site facts, per-page metadata and structured data.

// The live site serves from www, so every canonical and sitemap URL uses it.
export const SITE_URL = "https://www.sitechs.co";
export const SITE_NAME = "Sitechs";
export const CONTACT_EMAIL = "info@sitechs.co";

export const SOCIAL_LINKS = [
  "https://www.facebook.com/Sitechsofficial",
  "https://www.linkedin.com/company/sitechspakistan",
  "https://www.instagram.com/sitechs.official/",
  "https://www.upwork.com/agencies/sitechs/",
];

// Target markets, used in structured data.
const AREAS_SERVED = [
  ["Country", "United States"],
  ["Country", "United Kingdom"],
  ["Country", "Canada"],
  ["Country", "Australia"],
  ["Place", "Europe"],
  ["Country", "United Arab Emirates"],
].map(([type, name]) => ({ "@type": type, name }));

export const absoluteUrl = (path = "/") => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

const DEFAULT_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Sitechs: AI automation and web development agency" };

// Next.js replaces (not merges) `openGraph` between layouts and pages, so every
// page builds the full set here.
export function pageMeta({ title, description, path, image, type = "website", canonical }) {
  const url = canonical || absoluteUrl(path);
  const images = [image || DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_US", type, images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

// Titles are kept under ~60 characters and descriptions under ~160.
export const pages = {
  home: {
    path: "/",
    title: "AI Automation & Web Development Agency | Sitechs",
    description:
      "Sitechs builds AI automations, websites and Chrome extensions for businesses in the US, UK, Canada, Australia, Europe and UAE. Book a free audit.",
  },
  services: {
    path: "/services",
    title: "AI, Web Design & Development Services | Sitechs",
    description:
      "AI automation, website design, Next.js development and Chrome extensions from one team. Fixed scope, weekly demos, serving the US, UK, Europe and beyond.",
  },
  aiAutomations: {
    path: "/services/ai-automations",
    title: "AI Automation Agency: AI Agents & Workflows | Sitechs",
    description:
      "Custom AI agents, chatbots and CRM workflow automation built with n8n, Make and OpenAI. Cut repetitive work, with a pilot live in 2 to 4 weeks.",
  },
  websiteDesign: {
    path: "/services/website-design",
    title: "Website Design Services for Growing Businesses | Sitechs",
    description:
      "Conversion-focused website and UI/UX design: page architecture, visual direction, a component library and a clean developer handoff. Book a free call.",
  },
  websiteDevelopment: {
    path: "/services/website-development",
    title: "Next.js Web Development Services | Sitechs",
    description:
      "Next.js development agency for fast, SEO-ready websites and web apps with CMS, CRM and payment integrations. Typed, tested and measurable.",
  },
  chromeExtensions: {
    path: "/services/chrome-extensions",
    title: "Chrome Extension Development Company | Sitechs",
    description:
      "Custom Chrome extension development on Manifest V3: lead capture, data enrichment, CRM sync and Web Store publishing for teams or public users.",
  },
  hire: {
    path: "/hire",
    title: "Hire Dedicated Developers & AI Engineers | Sitechs",
    description:
      "Staff augmentation for US, UK and European teams. Hire AI automation engineers, Next.js developers, UI/UX designers and Chrome extension developers.",
  },
  caseStudies: {
    path: "/case-studies",
    title: "Case Studies: AI Automation & Web Projects | Sitechs",
    description:
      "Real Sitechs work: AI calling and email agents, a WhatsApp CRM bot, Next.js and WordPress websites, business dashboards and brand identities.",
  },
  carePlans: {
    path: "/website-care-plans",
    title: "Website Maintenance & Care Plans | Sitechs",
    description:
      "Monthly website maintenance for WordPress, Shopify and custom sites: updates, security, speed and conversion fixes on a plan that grows with you.",
  },
  startProject: {
    path: "/start-a-project",
    title: "Get a Quote for Your AI or Web Project | Sitechs",
    description:
      "Tell us about your AI automation, website or Chrome extension project. The person who would run it replies within one working day.",
  },
  blog: {
    path: "/blog",
    title: "AI Automation & Web Development Blog | Sitechs",
    description:
      "Practical guides on AI automation, websites and software for business owners, from what we learn shipping real projects.",
  },
};

const SERVICE_TYPES = [
  "AI automation",
  "Website design",
  "Website development",
  "Chrome extension development",
  "Website maintenance",
  "Staff augmentation",
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/assets/images/logo.png`,
      image: `${SITE_URL}/opengraph-image`,
      description: pages.home.description,
      email: CONTACT_EMAIL,
      sameAs: SOCIAL_LINKS,
      areaServed: AREAS_SERVED,
      knowsAbout: SERVICE_TYPES,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const breadcrumbSchema = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const serviceSchema = (name, page) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description: page.description,
  url: absoluteUrl(page.path),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: AREAS_SERVED,
});

export const faqSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
