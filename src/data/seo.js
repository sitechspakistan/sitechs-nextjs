// Single source for SEO: site facts, per-page metadata and structured data.

// The live site serves from www, so every canonical and sitemap URL uses it.
export const SITE_URL = "https://www.sitechs.co";
export const SITE_NAME = "Sitechs";
export const CONTACT_EMAIL = "info@sitechs.co";
// Shown in the footer, on the contact page, in the forms and on every hiring page.
export const WORKING_HOURS = "Full UK and Europe working day, Australian mornings, US overlap on request.";
const ORG_ID = `${SITE_URL}/#organization`;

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

// The blog's RSS feed (src/app/blog/feed.xml/route.js).
export const FEED_PATH = "/blog/feed.xml";

export const absoluteUrl = (path = "/") => (path === "/" ? SITE_URL : path.startsWith("http") ? path : `${SITE_URL}${path}`);

const DEFAULT_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Sitechs: AI automation and web development agency" };

// Next.js replaces (not merges) `openGraph` between layouts and pages, so every
// page builds the full set here. `article` adds dates, author and section.
export function pageMeta({ title, description, path, image, type = "website", article, feed }) {
  const url = absoluteUrl(path);
  const images = [image || DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: url, ...(feed && { types: { "application/rss+xml": absoluteUrl(feed) } }) },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_US", type, images, ...article },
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
      "Custom AI agents, chatbots and CRM workflow automation built with n8n, Make and OpenAI. Cut repetitive work, with a pilot live in 1 to 2 weeks.",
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
    title: "Hire Developers, Designers & AI Engineers | Sitechs",
    description:
      "Hire web developers, website designers and AI automation engineers who join your team full-time, part-time or for one project. Quote in writing first.",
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
    title: "Blog: AI Automation, Websites & SEO Guides | Sitechs",
    description:
      "Plain guides to AI automation, websites, SEO and hiring developers. Costs, comparisons and lessons from real client projects.",
  },
  // Policy pages. The text is in src/content/legal; change `updated` when it changes.
  privacy: {
    path: "/privacy-policy",
    heading: "Privacy policy",
    title: "Privacy Policy | Sitechs",
    description: "What information Sitechs collects through this website, why we use it, who handles it and how to see or delete yours.",
    updated: "2026-12-30",
  },
  terms: {
    path: "/terms",
    heading: "Terms of service",
    title: "Terms of Service | Sitechs",
    description: "The terms for using sitechs.co, and how scope, price, ownership and responsibility are agreed for client work.",
    updated: "2026-12-30",
  },
  cookies: {
    path: "/cookie-policy",
    heading: "Cookie policy",
    title: "Cookie Policy | Sitechs",
    description: "The few cookies sitechs.co uses, what each one does, how long it lasts and how to change your choice at any time.",
    updated: "2026-12-30",
  },
  gdpr: {
    path: "/gdpr",
    heading: "GDPR and data protection",
    title: "GDPR & Data Protection for Client Projects | Sitechs",
    description: "How Sitechs handles personal data in AI automation and web projects: data processing agreements, AI models, transfers and breaches.",
    updated: "2026-12-30",
  },
};

const TOPICS = [
  "AI automation",
  "AI agents and chatbots",
  "Workflow and CRM automation",
  "Website design",
  "Next.js web development",
  "Chrome extension development",
  "Website maintenance",
  "Staff augmentation",
];

// "Organization", not a LocalBusiness type: those require a street address.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      // Google asks for at least 112 x 112 px.
      logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/images/logo/sitechs-logo-square.png`, width: 320, height: 320 },
      image: `${SITE_URL}/opengraph-image`,
      description: pages.home.description,
      foundingDate: "2022",
      email: CONTACT_EMAIL,
      sameAs: SOCIAL_LINKS,
      areaServed: AREAS_SERVED,
      knowsAbout: TOPICS,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        url: `${SITE_URL}/start-a-project`,
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

const organizationRef = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL };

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

// "$2.4k" -> 2400, "$1,500 - $3,000" -> [1500, 3000], "Custom quote" -> []
const amounts = (price) =>
  (price.match(/\d[\d.,]*k?/gi) || []).map((n) => parseFloat(n.replace(/,/g, "")) * (/k$/i.test(n) ? 1000 : 1));

// One pricing card, as the page shows it.
function offer(pkg, url) {
  const [low, high] = amounts(pkg.price);
  const openEnded = pkg.unit === "from" || pkg.price.endsWith("+");
  const monthly = pkg.unit.startsWith("/ month");
  const priceSpecification = low && {
    "@type": monthly ? "UnitPriceSpecification" : "PriceSpecification",
    priceCurrency: "USD",
    ...(openEnded ? { minPrice: low } : high ? { minPrice: low, maxPrice: high } : { price: low }),
    ...(monthly && { unitCode: "MON" }),
  };
  return { "@type": "Offer", name: pkg.name, description: pkg.for, url, ...(priceSpecification && { priceSpecification }) };
}

export const serviceSchema = (name, page, packages) => {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description: page.description,
    url,
    provider: organizationRef,
    areaServed: AREAS_SERVED,
    ...(packages && {
      hasOfferCatalog: { "@type": "OfferCatalog", name: `${name} pricing`, itemListElement: packages.map((p) => offer(p, url)) },
    }),
  };
};

// Staff augmentation, with every role on /hire listed under its group.
export const hireSchema = (page, groups) => ({
  ...serviceSchema("Staff augmentation", page),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Roles you can hire",
    itemListElement: groups.map((group) => ({
      "@type": "OfferCatalog",
      name: group.title,
      itemListElement: group.roles.map((role) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: role.title, description: role.summary },
      })),
    })),
  },
});

// A listing page: `items` is [[name, path], ...] in the order shown.
export const collectionSchema = (page, items) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: page.title,
  description: page.description,
  url: absoluteUrl(page.path),
  mainEntity: {
    "@type": "ItemList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, url: absoluteUrl(path) })),
  },
});

// `author` is an entry from data/blog.js. Without one, Sitechs is the author.
const authorRef = (author) =>
  author?.person
    ? {
        "@type": "Person",
        name: author.name,
        jobTitle: author.role,
        url: absoluteUrl(`/blog/author/${author.slug}`),
        ...(author.links && { sameAs: author.links }),
        worksFor: { "@id": ORG_ID },
      }
    : organizationRef;

export const articleSchema = ({ type = "Article", path, headline, description, image, section, datePublished, dateModified, author, words }) => ({
  "@context": "https://schema.org",
  "@type": type,
  headline,
  description,
  ...(image && { image: absoluteUrl(image) }),
  ...(section && { articleSection: section }),
  ...(datePublished && { datePublished, dateModified: dateModified || datePublished }),
  ...(words && { wordCount: words }),
  url: absoluteUrl(path),
  mainEntityOfPage: absoluteUrl(path),
  inLanguage: "en",
  author: authorRef(author),
  publisher: organizationRef,
});

export const profileSchema = (author) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: { ...authorRef(author), description: author.bio, ...(author.photo && { image: absoluteUrl(author.photo) }) },
});

export const contactPageSchema = (page) => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: page.title,
  description: page.description,
  url: absoluteUrl(page.path),
  about: organizationRef,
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
