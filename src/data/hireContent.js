// Text for /hire that only the server needs. Roles and form options are in hire.js.
import { roles } from "./hire";
import { packages as aiPackages } from "./services/aiAutomations";
import { packages as designPackages } from "./services/websiteDesign";
import { packages as buildPackages } from "./services/websiteDevelopment";
import { packages as extensionPackages } from "./services/chromeExtensions";

export const facts = [
  { label: "Roles", value: "AI and automation, web development, WordPress, Chrome extensions, UI/UX and brand design" },
  { label: "Ways to hire", value: "Full-time, part-time, a small team, or a fixed project" },
  { label: "Where clients are", value: "United States, United Kingdom, Canada, Australia, Europe and the UAE" },
  { label: "Where work lives", value: "Your repositories, design files and project tools" },
  { label: "Price", value: "A written quote based on role, hours and length, before any work begins" },
];

// Smaller, fixed pieces of work. Prices come from each service page.
export const smallJobs = [
  {
    title: "Automation",
    href: "/services/ai-automations",
    link: "AI automation services",
    price: `One automation: ${aiPackages[0].price}`,
    items: [
      "Send website leads to your CRM",
      "Automatic email follow-ups",
      "Website or WhatsApp chatbot",
      "Invoice and document data capture",
      "Weekly reports that build themselves",
      "Fix a broken n8n or Make workflow",
    ],
  },
  {
    title: "Websites",
    href: "/services/website-development",
    link: "Website development services",
    price: `One-page build: ${buildPackages[0].price}`,
    items: [
      "Figma design to Next.js",
      "Move from WordPress to Next.js",
      "Page speed and Core Web Vitals fixes",
      "Technical SEO and schema markup",
      "Payment, booking or CRM integration",
      "Bug fixes on an existing site",
    ],
  },
  {
    title: "Chrome extensions",
    href: "/services/chrome-extensions",
    link: "Chrome extension services",
    price: `Single-task extension: ${extensionPackages[0].price}`,
    items: [
      "Lead capture from any web page",
      "Form filling and data entry",
      "Price and page-change alerts",
      "Manifest V2 to V3 upgrade",
      "Chrome Web Store submission",
    ],
  },
  {
    title: "Design",
    href: "/services/website-design",
    link: "Website design services",
    price: `Landing page design: ${designPackages[0].price}`,
    items: [
      "Landing page design",
      "Website redesign",
      "Mobile versions of desktop screens",
      "Figma component library",
      "Logo and brand guidelines",
    ],
  },
];

export const comparison = {
  columns: ["Hiring an employee", "Hiring a freelancer", "Hiring through Sitechs"],
  rows: [
    {
      label: "Finding the person",
      values: ["Job posts, screening and interviews", "You search and vet each one yourself", "You describe the role and meet who we propose"],
    },
    {
      label: "Skills you can reach",
      values: ["One person's skills", "One person's skills", "Design, development and automation in one team"],
    },
    {
      label: "When they get stuck",
      values: ["Your team helps", "They work it out alone", "They can ask the rest of our team"],
    },
    {
      label: "What you commit to",
      values: ["Salary, benefits and equipment", "Gig by gig, availability varies", "Hours or scope agreed in writing"],
    },
  ],
};

// Real client feedback, word for word. Never add a quote a client did not write.
export const testimonials = [
  {
    text: "Asif and his team were excellent! They helped us with a small POC using N8N and several AI Technologies connected together! They were very available and always friendly! We really enjoyed working with them and hope future opportunities arise to work together again.",
    project: "AI bot integration",
    year: "2025",
  },
  {
    text: "Thank you so much for your excellent work!! Your team had great communication and no detail was missed! :)",
    project: "WordPress website",
    year: "2025",
  },
  {
    text: "They are really good at what they do, pretty fast and on budget. Definitely will work with them again.",
    project: "Landing page fixes",
    year: "2023",
  },
];

export const faqData = [
  {
    q: "What is staff augmentation?",
    a: "Staff augmentation means adding outside people to your own team for as long as you need their skills. You set the priorities and direct the work; we employ and support the person.",
  },
  {
    q: "How is staff augmentation different from outsourcing?",
    a: "With outsourcing, you hand over a project and get a result back. With staff augmentation, the person joins your team and you direct their daily work. We offer both: hire a person, or give us a project with a fixed scope.",
  },
  {
    q: "Which developers and designers can I hire?",
    a: `You can hire for these roles: ${roles.map((role) => role.title).join(", ")}. If you need something close to these, describe it in the form and we will tell you whether we can cover it.`,
  },
  {
    q: "How do I hire an AI automation engineer?",
    a: "Start with the task, not the tool. List the steps your team repeats, how often they happen and which systems are involved. Then look for someone who has connected systems like yours before and can explain how errors are caught. Send us that list and we will propose a person to talk to.",
  },
  {
    q: "How much does it cost to hire a developer from Sitechs?",
    a: `It depends on the role, the hours and how long you need them, and you get a written quote before work begins. For fixed work, a single automation is ${aiPackages[0].price}, a one-page website build is ${buildPackages[0].price} and a single-task Chrome extension is ${extensionPackages[0].price}.`,
  },
  {
    q: "Can I hire someone for one small task?",
    a: "Yes. Fixing a workflow, speeding up a page or adding an integration can be a small project of its own, with the scope and price agreed first.",
  },
  {
    q: "How soon can someone start?",
    a: "It depends on the role and who is available. We give you a start date before you commit to anything.",
  },
  {
    q: "Will they work in my time zone?",
    a: "Tell us the hours you need to overlap with your team. We confirm what is possible before you commit.",
  },
  {
    q: "Who manages the person I hire?",
    a: "You do. You set the priorities and review the work in your own tools. We stay in contact with both of you, and they can ask the rest of our team for help.",
  },
];
