// Topics and authors for the blog. Posts are Markdown files in src/content/blog.

// Each topic has its own page (/blog/topic/<slug>) once it has a post, and sends
// readers to the service it supports. Add topics rarely: a few full ones rank
// better than many thin ones.
export const topics = [
  {
    slug: "ai-automation",
    name: "AI automation",
    title: "AI Automation Guides for Business Owners | Sitechs",
    description:
      "Plain guides to AI automation: what to automate first, what it costs, which tools fit, and how to keep AI agents and workflows reliable.",
    heading: "AI automation guides",
    intro:
      "What to automate first, what it costs to build and run, and how to keep it reliable once real customers depend on it.",
    service: {
      href: "/services/ai-automations",
      label: "See AI automation services",
      title: "Have a task you want off your team's plate?",
      text: "We build AI agents and workflows around the tools you already use, starting with one that is live in one to two weeks.",
    },
  },
  {
    slug: "web-development",
    name: "Web development",
    title: "Web Development Guides: Next.js & WordPress | Sitechs",
    description:
      "Practical web development guides on Next.js, WordPress, integrations and web apps, written for the people who pay for the build.",
    heading: "Web development guides",
    intro: "How to choose a platform, brief a developer, and end up with a site that is quick to load and easy to change.",
    service: {
      href: "/services/website-development",
      label: "See website development services",
      title: "Planning a new site or web app?",
      text: "We build in Next.js and WordPress, in your repository, with a fixed price agreed before we start.",
    },
  },
  {
    slug: "web-design",
    name: "Web design",
    title: "Website Design & UX Guides for Businesses | Sitechs",
    description:
      "Website design and UX guides: page structure, landing pages, redesigns and mobile layouts that help visitors decide and get in touch.",
    heading: "Website design guides",
    intro: "How to structure pages, plan a redesign, and design for the visitor who is deciding whether to contact you.",
    service: {
      href: "/services/website-design",
      label: "See website design services",
      title: "Is your website bringing in enquiries?",
      text: "We plan and design pages around the questions your customers ask, for desktop and phone.",
    },
  },
  {
    slug: "seo",
    name: "SEO and speed",
    title: "SEO & Website Speed Guides for Businesses | Sitechs",
    description:
      "Technical SEO, Core Web Vitals and AI search guides that explain what to fix first and why it matters to your enquiries.",
    heading: "SEO and website speed guides",
    intro: "How to get found in Google and AI answers, and how to fix the technical problems that hold pages back.",
    service: {
      href: "/website-care-plans",
      label: "See website care plans",
      title: "Want someone to look after this for you?",
      text: "Our monthly care plans cover updates, speed, security and search fixes for WordPress, Shopify and custom sites.",
    },
  },
  {
    slug: "chrome-extensions",
    name: "Chrome extensions",
    title: "Chrome Extension Guides for Business Teams | Sitechs",
    description:
      "Guides to building Chrome extensions: ideas, cost, Manifest V3, permissions and getting through Chrome Web Store review.",
    heading: "Chrome extension guides",
    intro: "When an extension is the right tool, what it takes to build one, and how to get it to your team or the Web Store.",
    service: {
      href: "/services/chrome-extensions",
      label: "See Chrome extension services",
      title: "Does your team retype things in the browser all day?",
      text: "We build private and public Chrome extensions, with a single-task extension at a fixed price.",
    },
  },
  {
    slug: "hiring",
    name: "Hiring",
    title: "Hiring Developers & Designers: Guides | Sitechs",
    description:
      "Guides to hiring developers, designers and AI engineers: costs, interview questions, freelancer or agency, and working with a remote team.",
    heading: "Guides to hiring developers and designers",
    intro: "What to ask, what to pay for, and how to tell a good candidate from a confident one.",
    service: {
      href: "/hire",
      label: "See who you can hire",
      title: "Need someone on your team?",
      text: "Hire a developer, designer or AI engineer full-time, part-time or for one project. You meet them first.",
    },
  },
];

// Google and readers both want to know who wrote an article. A named person with
// real experience is stronger than a company name. To add one:
//   "jane-doe": {
//     name: "Jane Doe", person: true, role: "Automation lead",
//     bio: "Two or three true sentences about their work.",
//     photo: "/assets/blog/authors/jane-doe.jpg",
//     links: ["https://www.linkedin.com/in/..."],
//   },
// then write `author: jane-doe` in a post. The page /blog/author/jane-doe
// appears with their first published post.
export const authors = {
  sitechs: {
    name: "Sitechs",
    role: "AI automation and development agency",
    bio: "We build AI automations, websites and Chrome extensions for businesses in the US, UK, Canada, Australia, Europe and the UAE. These articles come from that work.",
    photo: "/assets/images/logo/sitechs-logo-square.png",
  },
};

export const findTopic = (slug) => topics.find((topic) => topic.slug === slug);
