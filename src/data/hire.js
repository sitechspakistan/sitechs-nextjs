// Content for /hire (staff augmentation).

// `art` picks the illustration in components/ServiceArt.js.
export const roles = [
  {
    id: "ai",
    art: "automations",
    title: "AI Automation Engineer",
    summary: "Builds the agents and workflows that take repetitive work off your team.",
    does: ["AI agents and chatbots", "CRM and workflow automation", "Document processing and reporting"],
    stack: ["OpenAI", "LangChain", "n8n", "Make", "Python"],
  },
  {
    id: "dev",
    art: "development",
    title: "Next.js Developer",
    summary: "Ships typed, tested web products inside your repository and release process.",
    does: ["Front-end and full-stack features", "CMS, CRM and payment integrations", "Performance and SEO work"],
    stack: ["Next.js", "TypeScript", "Tailwind", "Headless CMS", "Vercel"],
  },
  {
    id: "design",
    art: "design",
    title: "UI/UX Designer",
    summary: "Turns product questions into screens your developers can build without guessing.",
    does: ["Page architecture and user flows", "Desktop and mobile design", "Component libraries and handoff"],
    stack: ["Figma", "Design systems", "Prototyping", "UX & IA"],
  },
  {
    id: "ext",
    art: "extensions",
    title: "Chrome Extension Developer",
    summary: "Puts your product or automation inside the browser tools your users already have open.",
    does: ["Popup and overlay interfaces", "Page capture and enrichment", "Web Store submission and updates"],
    stack: ["Manifest V3", "React", "TypeScript", "APIs"],
  },
];

export const engagementModels = [
  {
    name: "Full-time",
    title: "A dedicated person",
    body: "Someone who works on your product only, inside your tools and your stand-ups.",
    best: "Best for an ongoing roadmap",
  },
  {
    name: "Part-time",
    title: "A set share of the week",
    body: "Agreed hours each week for steady work that does not fill a whole role.",
    best: "Best for steady improvements",
  },
  {
    name: "Per project",
    title: "A fixed scope",
    body: "We take on a defined piece of work with the scope and price agreed in writing first.",
    best: "Best for a launch or a one-off build",
  },
];

export const hireSteps = [
  {
    n: "Step 01",
    title: "Tell us the role",
    body: "What the person will work on, the tools you use and the hours you need to overlap.",
    items: ["Role and skills", "Tools and stack", "Working hours"],
    out: "Output: role brief",
  },
  {
    n: "Step 02",
    title: "Meet your match",
    body: "We propose someone for the role. You talk to them and look at relevant work before deciding.",
    items: ["Profile and work samples", "Intro call"],
    out: "Output: your pick",
  },
  {
    n: "Step 03",
    title: "Agree the terms",
    body: "Hours or scope, price and start date, written down before anything begins.",
    items: ["Hiring model", "Price", "Start date"],
    out: "Output: signed agreement",
  },
  {
    n: "Step 04",
    title: "Start shipping",
    body: "They join your tools and routines, and you direct the work like you would with your own team.",
    items: ["Access and onboarding", "Regular check-ins"],
    out: "Output: work in progress",
  },
];

export const comparison = {
  columns: ["Local hire", "Freelancer", "Sitechs"],
  rows: [
    {
      label: "Finding the person",
      values: ["Job posts, screening, interviews", "Search and vet each one yourself", "Tell us the role, meet who we propose"],
    },
    {
      label: "Skills you can reach",
      values: ["One person's skill set", "One person's skill set", "Design, development and automation in one team"],
    },
    {
      label: "If they are stuck",
      values: ["Your team helps", "They work it out alone", "They can ask the rest of our studio"],
    },
    {
      label: "What you commit to",
      values: ["Salary, benefits, equipment", "Gig by gig, availability varies", "Hours or scope agreed in writing"],
    },
  ],
};

export const faqData = [
  {
    q: "What is staff augmentation?",
    a: "You add outside people to your own team for as long as you need their skills. You set the priorities and direct the work; we employ and support the person.",
  },
  {
    q: "Which roles can I hire?",
    a: "AI automation engineers, Next.js developers, UI/UX designers and Chrome extension developers. If you need a mix, or something close to these, describe it in the form and we will tell you whether we can cover it.",
  },
  {
    q: "How soon can someone start?",
    a: "It depends on the role and who is available. We give you a date before you commit to anything.",
  },
  {
    q: "How is the price worked out?",
    a: "It depends on the role, the hours and how long you need them. You get a written quote before any work begins.",
  },
  {
    q: "Which time zone will they work in?",
    a: "Tell us the hours you need to overlap with your team. We confirm what is possible before you commit.",
  },
  {
    q: "Where does the work live?",
    a: "In your repositories, design files and project tools, so nothing has to be handed over from ours.",
  },
];

export const hiringModels = [...engagementModels.map((m) => m.name), "Not sure yet"];
