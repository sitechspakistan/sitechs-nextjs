// Roles, steps and form options for /hire. The enquiry API reads the same lists,
// so an option added here works in the form straight away. The rest of the page's
// text is in hireContent.js, which keeps it out of the browser bundle. `links` on
// a role point to its own page, written in hireRoles.js.

// Free to use under the Unsplash licence. They are stock photos, so never
// caption them as the Sitechs team; swap in real team photos when there are some.
export const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;

// Three stock clips cut together, without sound (Mixkit Free License).
export const heroVideo = {
  large: "/assets/hire/hero.mp4",
  small: "/assets/hire/hero-small.mp4",
  poster: "/assets/hire/hero-poster.jpg",
  alt: "Developers and designers at work in a shared office",
};

export const faqPhoto = {
  src: photo("1629904853893-c2c8981a1dc5"),
  alt: "Two developers writing code side by side at their monitors",
};

export const heroPoints = ["Reply within one working day", "Price agreed in writing", "Work stays in your tools"];

export const roleGroups = [
  {
    id: "ai",
    title: "AI and automation",
    intro: "For teams losing hours to copy-paste, slow replies and manual reports.",
    photo: { src: photo("1758873268745-dd2cf0d677b5"), alt: "Colleagues reviewing work together on a desktop screen" },
    work: [
      { label: "AI calling agent", href: "/case-studies/ai-calling-agent-service-agency" },
      { label: "WhatsApp CRM bot", href: "/case-studies/whatsapp-crm-bot" },
    ],
    roles: [
      {
        title: "AI Automation Engineer",
        summary: "Finds the steps your team repeats and builds the workflows that handle them, from lead follow-up to document processing.",
        stack: "n8n, Make, Zapier, Python, OpenAI",
        links: [{ label: "AI automation engineers", href: "/hire/ai-automation-engineers" }],
      },
      {
        title: "AI Agent Developer",
        summary: "Builds chat, voice and WhatsApp agents that answer from your own data and take action inside your CRM.",
        stack: "OpenAI, LangChain, Pinecone, Python",
        links: [{ label: "AI automation engineers", href: "/hire/ai-automation-engineers" }],
      },
      {
        title: "n8n and Make Specialist",
        summary: "Builds new workflows, or repairs and documents the ones you already depend on.",
        stack: "n8n, Make, Zapier, APIs, webhooks",
        links: [{ label: "n8n developers", href: "/hire/n8n-developers" }],
      },
    ],
  },
  {
    id: "web",
    title: "Web and software development",
    intro: "For product and marketing teams with more to ship than people to ship it.",
    photo: { src: photo("1629904853716-f0bc54eea481"), alt: "Developers working at their desks in a bright office" },
    work: [
      { label: "Creative Triplet website", href: "/case-studies/creative-triplet" },
      { label: "Vezyon HR dashboard", href: "/case-studies/vezyon-dashboard" },
    ],
    roles: [
      {
        title: "Full-Stack Web Developer",
        summary: "Builds the whole feature, from the page people see to the database, logins and payments behind it.",
        stack: "Next.js, TypeScript, Postgres, Supabase, Stripe",
        links: [{ label: "web developers", href: "/hire/web-developers" }],
      },
      {
        title: "Next.js Developer",
        summary: "Ships full-stack features in your codebase: pages, dashboards, CMS, payments and the SEO details behind them.",
        stack: "Next.js, TypeScript, Tailwind, headless CMS, Vercel",
        links: [{ label: "Next.js developers", href: "/hire/nextjs-developers" }],
      },
      {
        title: "React Front-End Developer",
        summary: "Turns finished designs into fast, accessible interfaces that behave the same on every screen.",
        stack: "React, TypeScript, Tailwind",
        links: [{ label: "React developers", href: "/hire/nextjs-developers" }],
      },
      {
        title: "WordPress and Shopify Developer",
        summary: "Builds, fixes and speeds up the site or store your marketing team already runs.",
        stack: "WordPress, Elementor, Shopify",
        links: [{ label: "WordPress developers", href: "/hire/wordpress-developers" }, { label: "Shopify developers", href: "/hire/shopify-developers" }],
      },
      {
        title: "Laravel Developer",
        summary: "Builds the portals, dashboards and internal systems that replace shared spreadsheets.",
        stack: "PHP, Laravel, APIs",
        links: [{ label: "web developers", href: "/hire/web-developers" }],
      },
      {
        title: "Chrome Extension Developer",
        summary: "Puts your product or automation inside the browser tabs your users already have open.",
        stack: "Manifest V3, React, TypeScript",
        links: [{ label: "Chrome extension developers", href: "/hire/chrome-extension-developers" }],
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    intro: "For teams whose developers are waiting on screens, or guessing without them.",
    photo: { src: photo("1581291518857-4e27b48ff24e"), alt: "A designer sketching website wireframes and user goals on paper" },
    work: [
      { label: "Your Friend Infertility website", href: "/case-studies/yfi-website" },
      { label: "EventsHub Dubai logo", href: "/case-studies/eventshub-dubai" },
    ],
    roles: [
      {
        title: "Website Designer",
        summary: "Plans and designs the pages that explain what you do and turn visitors into enquiries.",
        stack: "Figma, page structure, responsive design",
        links: [{ label: "website designers", href: "/hire/web-designers" }],
      },
      {
        title: "UI/UX Designer",
        summary: "Plans the user flow, designs every screen for desktop and mobile, and hands over files developers can build from.",
        stack: "Figma, prototyping, design systems",
        links: [{ label: "UI/UX designers", href: "/hire/ui-ux-designers" }],
      },
      {
        title: "Brand and Logo Designer",
        summary: "Creates the logo, colours and type your website, ads and documents will share.",
        stack: "Logo design, brand guidelines",
      },
    ],
  },
];

export const roles = roleGroups.flatMap((group) => group.roles);

export const engagementModels = [
  {
    name: "Full-time",
    title: "One person, on your product only",
    body: "They join your stand-ups, work from your backlog and use your tools, like anyone else on the team.",
    best: "An ongoing roadmap",
  },
  {
    name: "Part-time",
    title: "Agreed hours each week",
    body: "Steady progress on work that matters but does not fill a whole role.",
    best: "Regular improvements",
  },
  {
    name: "Small team",
    title: "Two or more people together",
    body: "For example, a designer and a Next.js developer, or a developer and an automation engineer.",
    best: "Work that needs more than one skill",
  },
  {
    name: "Per project",
    title: "A defined piece of work",
    body: "Scope and price are agreed in writing first, then we deliver it. Small jobs work this way too.",
    best: "A launch or a one-off build",
  },
];

// The first three are also sent in the auto-reply email.
export const hireSteps = [
  {
    title: "Tell us what you need",
    body: "The role, the work and the hours you need to overlap. A person replies within one working day.",
  },
  {
    title: "Meet the person",
    body: "We propose someone who fits. You talk to them and see relevant work before you decide.",
  },
  {
    title: "Agree the terms",
    body: "Hours or scope, price and start date, all in writing before anything begins.",
  },
  {
    title: "Start work",
    body: "They get access to your tools and pick up their first task. You set the priorities from there.",
  },
];

const SMALL_JOB = "A small one-off job";
const NOT_SURE = "Not sure yet";

// Form options.
export const roleOptions = [...roles.map((role) => role.title), SMALL_JOB, NOT_SURE];
export const hiringModels = [NOT_SURE, ...engagementModels.map((model) => model.name)];
export const startOptions = [NOT_SURE, "As soon as possible", "Within a month", "In one to three months"];
