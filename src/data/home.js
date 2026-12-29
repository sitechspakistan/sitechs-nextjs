import { packages as aiPackages } from "./services/aiAutomations";
import { packages as buildPackages } from "./services/websiteDevelopment";
import { packages as carePackages } from "./carePlans";

export const navLinks = [
  { href: "/case-studies", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/website-care-plans", label: "Care Plans" },
  { href: "/hire", label: "Hire Talent" },
  { href: "/blog", label: "Blog" },
];

// Sizes are the image files' own. `pale` darkens a logo made for dark backgrounds.
export const clientLogos = [
  { src: "/assets/images/clients/1.png", name: "Creative Triplet", width: 230, height: 120 },
  { src: "/assets/images/clients/2.png", name: "Your Friend Infertility", width: 93, height: 120 },
  { src: "/assets/images/clients/3.png", name: "EventsHub", width: 209, height: 120 },
  { src: "/assets/images/clients/4.png", name: "My Story", width: 237, height: 120 },
  { src: "/assets/images/clients/5.png", name: "Relentless Triggers", width: 570, height: 120, pale: true },
  { src: "/assets/images/clients/6.png", name: "Crafty Words", width: 206, height: 120 },
  { src: "/assets/images/clients/7.png", name: "Mortgage Loan Originators", width: 237, height: 120 },
  { src: "/assets/images/clients/8.png", name: "Chica Travelista", width: 267, height: 120 },
  { src: "/assets/images/clients/9.png", name: "Travelista Travels", width: 343, height: 120 },
];

export const workData = [
  { img: "/assets/images/work/creative-triplet.webp", title: "Creative Triplet", href: "/case-studies/creative-triplet", year: "2025", metric: "2 days → 11 min", result: "Agent-driven intake replaced a manual lead queue: enquiries are scored, routed and answered before a human opens the inbox.", chips: ["AI automation", "Website"] },
  { img: "/assets/images/work/hiller-media-group.jpg", title: "Hiller Media Group", href: "/case-studies/hiller-media-group", year: "2025", metric: "+38% enquiry conversion", result: "Creator-economy agency site rebuilt around one campaign CTA, with enquiry routing automated end to end.", chips: ["Website design", "Next.js"] },
  { img: "/assets/images/work/vezuon-hr.jpg", title: "Vezyon HR", href: "/case-studies/vezyon-dashboard", year: "2024", metric: "21 staff, zero spreadsheets", result: "Attendance, applications and shift data pulled into one dashboard that fetches from the device log automatically.", chips: ["Dashboard", "Automation"] },
  { img: "/assets/images/work/upfeeds.jpg", title: "UpFeeds", href: "/case-studies/upfeeds", year: "2024", metric: "1 hr/day per agent", result: "Keyword-driven job feeds with an in-browser tool that captures, filters and files opportunities as they appear.", chips: ["Extension", "Automation"] },
].map((w, i) => ({
  ...w,
  n: String(i + 1).padStart(2, "0"),
  plate: i % 2 ? "#E4DFD6" : "#E9E5DC",
  offset: i % 2 ? "56px" : "0px",
  drift: i % 2 ? -0.045 : 0.03,
}));

export const servicesData = [
  { num: "01", title: "AI Automations", href: "/services/ai-automations", flagship: true, body: "Cut 20+ hours of manual operations a week. AI agents and pipelines for lead qualification, support triage, document processing and reporting that writes itself.", points: ["AI agents & assistants", "Workflow automation", "RAG & internal search"] },
  { num: "02", title: "Website Design", href: "/services/website-design", flagship: false, body: "Conversion-led design and UX as one system — brand, page architecture and a component library your developers build from without guesswork.", points: ["UX & IA", "Design systems", "Landing pages"] },
  { num: "03", title: "Website Development", href: "/services/website-development", flagship: false, body: "Next.js builds that ship fast and stay fast: typed, tested, accessible and wired straight into the automation layer behind them.", points: ["Next.js & headless CMS", "Performance budgets", "CRM integration"] },
  { num: "04", title: "Chrome Extensions", href: "/services/chrome-extensions", flagship: false, body: "Put automation inside the tools your team already lives in, so nobody has to learn a new dashboard to get the benefit.", points: ["Internal tools", "Data capture", "Web Store release"] },
];

export const statsData = [
  { value: "235+", label: "Products shipped" },
  { value: "4+", label: "Years in business" },
];

export const stepsData = [
  { n: "Week 01", title: "Discovery", body: "We audit your workflows and time-cost every manual step worth removing.", out: "Output: opportunity map" },
  { n: "Week 02", title: "Strategy", body: "A prioritised plan: what an agent handles, what a human keeps, what it is worth.", out: "Output: automation spec" },
  { n: "Week 03", title: "Build & automate", body: "Pipelines, agents and the interface layer built in parallel, demoed weekly.", out: "Output: working pilot" },
  { n: "Week 04", title: "Launch & tune", body: "Monitoring, guardrails and iteration against real throughput data.", out: "Output: live system" },
];

export const plansData = [
  { name: "Starter Care", price: "$299", unit: "/ month", popular: false, for: "Keeps your website stable, secure and quietly looked after.", items: ["Updates & security patching", "Bug fixes", "Daily backups", "Basic support"], cta: "Get started" },
  { name: "Growth Optimization", price: "$299–$599", unit: "/ month", popular: true, for: "For improving performance and conversions every month.", items: ["Everything in Starter", "Monthly development hours", "Landing page updates", "Speed optimization", "Conversion improvements"], cta: "Get started" },
  { name: "Agency Partner", price: "$800–$2,000+", unit: "/ month", popular: false, for: "For agencies and scaling businesses that need a development partner.", items: ["Dedicated developer hours", "Priority support", "Custom development", "Funnel improvements", "White-label support option"], cta: "Get started" },
];

export const convoStats = [
  { value: "< 10s", label: "First reply, any hour" },
  { value: "3×", label: "More booked calls" },
  { value: "24/7", label: "Never off, never rude" },
];

export const faqData = [
  { q: "Where does AI automation actually fit in my business?", a: "Anywhere a person repeats a decision with rules behind it: qualifying leads, triaging tickets, reading documents, building reports. On the audit call we time-cost those steps and tell you which are worth automating — and which are not." },
  { q: "How fast can you ship something real?", a: "An automation pilot goes live in one to two weeks. A full design and build runs six to ten weeks depending on scope and content readiness. You see working software every week, not status decks." },
  { q: "Do you work with startups or established companies?", a: "Both. Roughly half our work is founder-led teams under twenty people; the rest are established companies replacing manual back-office processes." },
  { q: "Can you take over an existing site or system?", a: "Yes. We audit what exists, keep what earns its place, and rebuild the rest — usually in Next.js, with your content migrated." },
  { q: "What happens after launch?", a: "Automations get monitoring, guardrails and a monthly tuning window. Sites get a support retainer or a clean documented handoff, whichever you prefer." },
  { q: "What does Sitechs do?", a: "Sitechs is an AI automation and development agency. We build AI automations, websites, web apps and Chrome extensions, and place engineers and designers inside client teams." },
  { q: "How much does an AI automation or website project cost?", a: `A single AI automation is ${aiPackages[0].price}, a one-page website build is ${buildPackages[0].price} and website care plans start at ${carePackages[0].price} a month. You get the scope and price in writing before work starts.` },
  { q: "Which countries do you work with?", a: "We work with businesses in the United States, the United Kingdom, Canada, Australia, Europe and the United Arab Emirates. Our hours cover the full UK and Europe working day and Australian mornings, with US overlap on request." },
];

export const ctaStripItems = [...Array(2)].flatMap(() => [
  "Book a call",
  "Free automation audit",
  "Fixed scope",
  "Weekly demos",
  "Ship in 4 weeks",
]);
