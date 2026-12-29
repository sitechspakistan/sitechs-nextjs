// The pages under /hire, one per entry, drawn by src/app/hire/[role]/page.js.
// Add an entry here and its page, sitemap line and links appear on their own.
//
// Write every entry from scratch. Pages that repeat each other with the job
// title swapped compete in Google and can count as spam.
//   select  the roles ticked in the form (titles from hire.js)
//   work    case study slugs, with a line on why each one is relevant
//   review  the `project` of the review in reviews.js to show large (optional)
import { photo } from "./hire";
import { packages as aiPackages } from "./services/aiAutomations";
import { packages as designPackages } from "./services/websiteDesign";
import { packages as buildPackages } from "./services/websiteDevelopment";
import { packages as extensionPackages } from "./services/chromeExtensions";
import { packages as carePackages } from "./carePlans";

const WAYS = "Full-time, part-time or for one fixed project";

export const hireRoles = [
  {
    slug: "web-developers",
    name: "web developers",
    select: ["Full-Stack Web Developer"],
    title: "Hire Web Developers: Full-Stack & Front-End | Sitechs",
    description:
      "Hire web developers for new websites, web apps, dashboards and fixes. Meet the developer first and get the price in writing before work starts.",
    heading: "Hire web developers who can build the whole thing",
    intro:
      "Get a developer for a new website, a customer portal, or the list of fixes nobody has time for. They work in your repository and you see progress every week.",
    image: { src: photo("1551434678-e076c223a692"), alt: "Two web developers working side by side in a bright office" },
    question: "What does a web developer do?",
    answer:
      "A web developer builds and maintains websites and web applications. Front-end developers build what people see and click. Back-end developers build the database, logins and logic behind it. A full-stack developer does both, which suits smaller teams that need one person to finish a feature.",
    facts: [
      { label: "Front end", value: "Next.js, React, TypeScript, Tailwind" },
      { label: "Back end", value: "PHP Laravel, Postgres, Supabase, REST APIs" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed prices", value: `One-page build ${buildPackages[0].price}. Web apps from ${buildPackages[2].price}` },
    ],
    tasks: [
      { title: "Business websites", body: "Fast pages your marketing team can edit without calling a developer." },
      { title: "Portals and dashboards", body: "Logins, roles, reports and approvals in place of shared spreadsheets." },
      { title: "Payments and bookings", body: "Stripe, calendars and your CRM connected, then tested from first click to receipt." },
      { title: "Finishing AI-built apps", body: "Take a prototype made with an AI coding tool and make it secure, tested and ready for real users." },
      { title: "Speed and SEO fixes", body: "Find what slows the site down or blocks Google, and fix it in order of impact." },
      { title: "Taking over old code", body: "Read what the last developer left, document it, and make it safe to change." },
    ],
    checks: [
      { q: "Can I see something you built that is live?", a: "They open a real site and say which parts were theirs." },
      { q: "Who will own the code and hosting?", a: "You do. The repository and the hosting are in your company's accounts from day one." },
      { q: "How will I see progress?", a: "A private test link that updates every week, so you never wait for a big reveal." },
      { q: "What happens if a release breaks something?", a: "They can return to the previous version in minutes, and they have done it before." },
    ],
    work: [
      { slug: "vezyon-dashboard", text: "A Laravel portal for attendance, shifts and leave, connected to the client's biometric system." },
      { slug: "upfeeds", text: "A web portal that watches for new jobs and sends desktop alerts when one matches." },
    ],
    review: "Landing page fixes",
    faq: [
      {
        q: "How much does it cost to hire a web developer?",
        a: `It depends on the hours and the length of the work, and you get a written quote first. For fixed projects, a one-page build is ${buildPackages[0].price}, a marketing site of five to eight pages starts at ${buildPackages[1].price}, and web apps with logins start at ${buildPackages[2].price}.`,
      },
      {
        q: "Should I hire a freelancer, an agency or a full-time developer?",
        a: "A freelancer suits a short, clear task. A full-time employee suits years of steady work. An agency suits a project that needs design, development and testing together, or a team that needs a developer without a long recruitment process.",
      },
      {
        q: "Do I need a front-end, back-end or full-stack developer?",
        a: "If the design is ready and the data already exists, a front-end developer is enough. If you need logins, a database or payments, you need back-end skills too. When you are not sure, start with a full-stack developer.",
      },
      {
        q: "Can you fix or finish an app built with AI tools?",
        a: "Yes. We first review the code for security, data handling and structure, then tell you what can stay and what should be rebuilt. You get that list with a price before any work starts.",
      },
    ],
  },
  {
    slug: "web-designers",
    name: "website designers",
    select: ["Website Designer"],
    title: "Hire Website Designers for Your Business | Sitechs",
    description:
      "Hire a website designer to plan and design pages that explain what you do and bring in enquiries. Figma files, mobile designs and a developer handoff.",
    heading: "Hire a website designer who starts with your customer",
    intro:
      "Good website design answers a visitor's questions in the right order. Hire a designer for a new site, a redesign, or one page that has to perform.",
    image: { src: photo("1787647561487-dc2e75950374"), alt: "A design team choosing colours and layouts around a table" },
    question: "What does a website designer do?",
    answer:
      "A website designer decides what each page says, in what order, and how it looks on a computer and a phone. The result is a set of finished page designs, usually in Figma, that a developer can build from. Some designers also build the site; many hand it to a developer.",
    facts: [
      { label: "You receive", value: "Figma designs for desktop and mobile, plus a component library" },
      { label: "Revisions", value: "Two rounds per phase on fixed projects" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed prices", value: `Landing page ${designPackages[0].price}. Marketing site from ${designPackages[1].price}` },
    ],
    tasks: [
      { title: "Website redesign", body: "Keep the pages that work, rethink the ones that do not, and protect the rankings you have." },
      { title: "Landing pages", body: "One page, one offer and one action, designed around the ad or email that leads to it." },
      { title: "New business websites", body: "Page plan, copy direction and full designs for a company starting from nothing." },
      { title: "Mobile layouts", body: "Phone screens designed on purpose, with buttons and text sized for a thumb." },
      { title: "Online store pages", body: "Category, product and cart pages that make choosing and paying simple." },
      { title: "Brand on the web", body: "Your logo, colours and type turned into buttons, forms and cards that match everywhere." },
    ],
    checks: [
      { q: "What would you change on our current site first?", a: "They ask who visits and what those people need before they mention colours." },
      { q: "Do you design the phone version too?", a: "Yes, every page. Some start with the phone because that is where most of your visitors are." },
      { q: "What will our developer receive?", a: "A tidy Figma file with spacing, states and components named, and a call to walk through it." },
      { q: "How do you handle a redesign without losing traffic?", a: "They list the pages that rank today, keep their content, and plan redirects for any address that changes." },
    ],
    work: [
      { slug: "yfi-website", text: "A warm community website with stories, a resource hub and volunteer sign-up, designed and built by us." },
      { slug: "creative-triplet", text: "A redesign for a video agency that puts its showreel and client logos on the first screen." },
    ],
    faq: [
      {
        q: "How much does it cost to hire a website designer?",
        a: `With us, a single landing page design is ${designPackages[0].price} and a marketing site of five to eight pages starts at ${designPackages[1].price}. Hourly or monthly work is quoted in writing based on the hours you need. These prices cover design; the build is quoted separately.`,
      },
      {
        q: "Should I hire a web designer or build the site myself?",
        a: "A website builder is fine for a simple page with your hours and contact details. Hire a designer when the site has to win customers, explain something complicated, or stand next to stronger competitors.",
      },
      {
        q: "Can AI design my website instead?",
        a: "AI tools can give you a quick first draft. They do not know your customers, your proof or why people hesitate to buy, so drafts tend to look and sound alike. Use a draft to collect ideas, then have a designer make the decisions that affect sales.",
      },
      {
        q: "What is the difference between a web designer and a web developer?",
        a: "The designer decides what the pages say and how they look. The developer turns those designs into a working website. We have both, so one team can do the whole job.",
      },
    ],
  },
  {
    slug: "wordpress-developers",
    name: "WordPress developers",
    select: ["WordPress and Shopify Developer"],
    title: "Hire WordPress Developers & Experts | Sitechs",
    description:
      "Hire a WordPress developer to build, speed up, secure or repair your site. One-off fixes, monthly care or part-time help, with the price agreed first.",
    heading: "Hire a WordPress developer for builds, fixes and care",
    intro:
      "Slow pages, plugins that break on update, a theme nobody dares to touch. Hire a WordPress developer for one fix, a rebuild, or steady monthly help.",
    image: { src: photo("1583508915901-b5f84c1dcde1"), alt: "A developer editing website code on a wide monitor" },
    question: "What does a WordPress developer do?",
    answer:
      "A WordPress developer builds and maintains websites that run on WordPress. The work includes custom themes, Elementor pages, plugin setup, WooCommerce stores, speed, security and updates. A good one uses fewer plugins, because each plugin is one more thing that can slow down or break.",
    facts: [
      { label: "Works with", value: "WordPress, Elementor, WooCommerce, custom PHP themes" },
      { label: "Good for", value: "Content-led sites your team edits every week" },
      { label: "Ways to hire", value: WAYS },
      { label: "Monthly care", value: `Plans from ${carePackages[0].price} a month` },
    ],
    tasks: [
      { title: "Custom themes", body: "A theme built for your content, light enough to load quickly." },
      { title: "Elementor pages", body: "New sections and templates that your team can copy and edit safely." },
      { title: "Speed repair", body: "Image sizes, caching, unused scripts and heavy plugins, fixed one at a time and measured." },
      { title: "Broken or hacked sites", body: "Find the cause, clean the files, close the gap and set up backups." },
      { title: "Plugin clean-up", body: "Remove what is unused, replace what is risky, and update the rest on a test copy first." },
      { title: "Moving off WordPress", body: "When the site has outgrown it, move the content to Next.js with redirects in place." },
    ],
    checks: [
      { q: "Where do you test updates?", a: "On a copy of the site. Updating plugins on the live site is a warning sign." },
      { q: "How many plugins would you use here?", a: "As few as possible, with a reason for each one." },
      { q: "Page builder or custom theme?", a: "It depends on who edits the site. They ask about your team before choosing." },
      { q: "What do you do before touching a site?", a: "Take a full backup and check that it can be restored." },
    ],
    work: [
      { slug: "hiller-media-group", text: "A WordPress redesign with a clearer layout, faster loading and simple content editing." },
      { slug: "yfi-website", text: "A WordPress community site with a resource hub, stories and volunteer sign-up." },
    ],
    review: "WordPress website",
    faq: [
      {
        q: "How much does it cost to hire a WordPress developer?",
        a: `Small fixes are quoted one by one, and longer work is quoted by hours. If you want ongoing updates, security and small changes, our care plans start at ${carePackages[0].price} a month.`,
      },
      {
        q: "Can a WordPress developer make my site faster?",
        a: "Usually, yes. The common causes are oversized images, too many plugins, page builder code and slow hosting. We measure first and fix the biggest cause first. If the theme itself is the problem, we tell you before you spend money on small fixes.",
      },
      {
        q: "Is WordPress still a good choice for a business website?",
        a: "Yes, when your team publishes often and wants a familiar editor. For very fast marketing sites or anything with logins and custom features, Next.js is often a better fit. We build with both, so we can recommend either.",
      },
      {
        q: "Can I hire someone for one WordPress fix?",
        a: "Yes. Send the site address and what is going wrong. We reply with what we think the cause is, the price and how long it should take.",
      },
    ],
  },
  {
    slug: "shopify-developers",
    name: "Shopify developers",
    select: ["WordPress and Shopify Developer"],
    title: "Hire Shopify Developers & Theme Experts | Sitechs",
    description:
      "Hire a Shopify developer for theme changes, store speed, product pages, app connections and automations. Fixed jobs or monthly help, priced first.",
    heading: "Hire a Shopify developer to improve the store you have",
    intro:
      "Most stores need better product pages, fewer apps and a faster theme before they need a rebuild. Hire someone to fix those in order.",
    image: { src: photo("1524749292158-7540c2494485"), alt: "A developer reviewing a web page on a large desktop screen" },
    question: "What does a Shopify developer do?",
    answer:
      "A Shopify developer changes how a Shopify store looks and works beyond the standard settings. They edit themes with Liquid, Shopify's template language, build custom sections, connect apps and outside systems, and keep the store fast. They also help stores move from another platform.",
    facts: [
      { label: "Works with", value: "Liquid themes, custom sections, Shopify apps and APIs" },
      { label: "Also covers", value: "Order, stock and email automations with n8n, Make or Zapier" },
      { label: "Ways to hire", value: WAYS },
      { label: "Monthly care", value: `Plans from ${carePackages[0].price} a month` },
    ],
    tasks: [
      { title: "Theme changes", body: "Custom sections your team can add and move in the theme editor." },
      { title: "Product pages", body: "Clearer options, sizing, delivery details and reviews where buyers look for them." },
      { title: "Store speed", body: "Remove leftover app code, compress images and cut scripts that load on every page." },
      { title: "App clean-up", body: "Replace paid apps that do one small thing with a few lines in the theme." },
      { title: "Store automations", body: "Send orders, stock levels and customers to the tools your team already uses." },
      { title: "Moving to Shopify", body: "Products, customers and pages transferred, with redirects so old links still work." },
    ],
    checks: [
      { q: "Would you edit our live theme?", a: "No. They duplicate it, work on the copy, and publish after you approve." },
      { q: "Do we need an app for this?", a: "They check whether the theme can do it first, since each app adds cost and code." },
      { q: "Do our old Shopify Scripts need replacing?", a: "They know Scripts stopped running on June 30, 2026 and check what replaced your discounts." },
      { q: "How do you measure store speed?", a: "On a phone, on real product pages, before and after each change." },
    ],
    work: [
      { slug: "custom-patch-hats-store", text: "An online hat store with categories, product search and cart, designed for phones and desktops." },
      { slug: "inizio-solutions", text: "A website for a custom patch business, built to be found in search and bring in quote requests." },
    ],
    faq: [
      {
        q: "How much does it cost to hire a Shopify developer?",
        a: `Theme changes and fixes are quoted as small fixed jobs. For regular improvements, our care plans cover Shopify stores and start at ${carePackages[0].price} a month. A larger redesign or move is quoted after we have seen the store.`,
      },
      {
        q: "Do I need a Shopify developer or a Shopify designer?",
        a: "If you know what the page should look like, you need a developer. If you know sales are low but not why, start with a designer. We can put both on the same store.",
      },
      {
        q: "Why is my Shopify store slow?",
        a: "The usual reasons are app code that stays behind after an app is removed, very large images, and sliders or video at the top of the home page. A developer can find which one matters most in your store.",
      },
      {
        q: "What replaced Shopify Scripts?",
        a: "Shopify Functions. Shopify Scripts stopped running on June 30, 2026, so custom discount, shipping or payment rules built with them need a replacement app or a Function.",
      },
    ],
  },
  {
    slug: "nextjs-developers",
    name: "Next.js developers",
    select: ["Next.js Developer"],
    title: "Hire Next.js & React Developers | Sitechs",
    description:
      "Hire Next.js and React developers for fast websites, SaaS features and migrations. TypeScript, headless CMS, SEO and tests, in your own repository.",
    heading: "Hire Next.js and React developers for your product",
    intro:
      "Add a developer who can take a ticket from design to production. They join your repository, follow your review process and care about load time.",
    image: { src: photo("1534665482403-a909d0d97c67"), alt: "A developer writing React code on a laptop" },
    question: "What does a Next.js developer do?",
    answer:
      "A Next.js developer builds websites and web apps with Next.js, a framework based on React. React handles the interface. Next.js adds pages, server rendering, image handling and API routes, so content reaches visitors and search engines quickly. A strong Next.js developer is also a strong React developer.",
    facts: [
      { label: "Works with", value: "Next.js App Router, React, TypeScript, Tailwind" },
      { label: "Connects to", value: "Sanity, Payload, Supabase, Stripe, HubSpot, Vercel" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed prices", value: `One-page build ${buildPackages[0].price}. Marketing site from ${buildPackages[1].price}` },
    ],
    tasks: [
      { title: "Figma to Next.js", body: "Designs turned into typed components that match at every screen size." },
      { title: "WordPress to Next.js", body: "Content, addresses and rankings carried over, with redirects tested before launch." },
      { title: "SaaS features", body: "Dashboards, settings, billing and roles added to the product you already have." },
      { title: "App Router upgrades", body: "Move from the old Pages Router one route at a time, without stopping releases." },
      { title: "Core Web Vitals", body: "Less JavaScript, better images and steadier layouts, checked with real visitor data." },
      { title: "Headless CMS", body: "Content blocks your marketers can add, preview and publish themselves." },
    ],
    checks: [
      { q: "When would you use a client component?", a: "Only where something is interactive. Everything else stays on the server to keep pages light." },
      { q: "How do you keep a page fast as it grows?", a: "They set a size budget and check it on every change, before release." },
      { q: "How would you handle SEO for 200 pages?", a: "Titles, canonicals, schema and the sitemap come from the same data as the page." },
      { q: "When is Next.js the wrong choice?", a: "They can name a case, such as a small site edited daily by people who love WordPress." },
    ],
    work: [
      { slug: "creative-triplet", text: "A full move from Elementor to Next.js for a video-heavy site, with faster pages and playback." },
      { slug: "inizio-solutions", text: "A Next.js website with structured data and local SEO that ranked in more than 50 cities." },
    ],
    faq: [
      {
        q: "How much does it cost to hire a Next.js developer?",
        a: `You get a written quote based on the hours and length of the work. As fixed projects, a one-page Next.js build is ${buildPackages[0].price}, a marketing site with a CMS starts at ${buildPackages[1].price}, and web apps start at ${buildPackages[2].price}.`,
      },
      {
        q: "Should I hire a React developer or a Next.js developer?",
        a: "For a website or product that needs search traffic and fast first loads, hire a Next.js developer. For a tool that sits behind a login and already uses plain React, a React developer is enough. Most people who know Next.js well can do both.",
      },
      {
        q: "Is Next.js good for SEO?",
        a: "Yes. It can send finished HTML to search engines, and it has built-in support for metadata, sitemaps and image sizes. Those tools only help when someone sets them up properly, so ask to see a site they have ranked.",
      },
      {
        q: "Can your developer work in our existing codebase?",
        a: "Yes. They start with a small ticket to learn your setup, follow your branch and review rules, and work in your repository from the first day.",
      },
    ],
  },
  {
    slug: "ui-ux-designers",
    name: "UI/UX designers",
    select: ["UI/UX Designer"],
    title: "Hire UI/UX Designers for Apps & Products | Sitechs",
    description:
      "Hire a UI/UX designer for your app, dashboard or SaaS product. User flows, clickable prototypes, design systems and Figma files ready for developers.",
    heading: "Hire a UI/UX designer for your app or product",
    intro:
      "When people get stuck in your product, more features rarely help. Hire a designer to map the flow, test it and give your developers clear screens.",
    image: { src: photo("1522542550221-31fd19575a2d"), alt: "Hand-drawn wireframes of app and website layouts" },
    question: "What does a UI/UX designer do?",
    answer:
      "A UI/UX designer plans how a product works and how it looks. UX, or user experience, covers the steps a person takes to finish a task. UI, or user interface, covers the screens, buttons and text they see. For most apps, one designer handles both and works closely with the developers.",
    facts: [
      { label: "Works with", value: "Figma, clickable prototypes, design systems" },
      { label: "You receive", value: "Flows, screens, every state, and a named component library" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed price", value: `Product and app interface design from ${designPackages[2].price}` },
    ],
    tasks: [
      { title: "User flows", body: "Every step from sign-up to finished task, drawn before any screen is styled." },
      { title: "Dashboards", body: "The numbers people act on first, and the rest one click away." },
      { title: "Clickable prototypes", body: "Something users can try before you pay to build it." },
      { title: "Design systems", body: "Shared buttons, forms and tables, so new screens take hours and still match." },
      { title: "Product reviews", body: "A walk through your app with a ranked list of what confuses people." },
      { title: "Missing states", body: "Empty, loading and error screens, designed before a developer has to guess." },
    ],
    checks: [
      { q: "Show me a design you changed after testing it.", a: "They can say what users did, what surprised them, and what they changed." },
      { q: "What happens when there is no data yet?", a: "They have designed empty and error screens before and ask about yours." },
      { q: "How do you work with developers?", a: "Early calls, named components and answers during the build, well past the handoff." },
      { q: "What would you leave out?", a: "They can cut a feature or a step and explain why the product gets easier." },
    ],
    work: [
      { slug: "vezyon-dashboard", text: "Dashboard screens that show attendance, applications and staff numbers in one view." },
      { slug: "custom-patch-hats-store", text: "Interface design for a store with many similar products, built around search and categories." },
    ],
    faq: [
      {
        q: "How much does it cost to hire a UI/UX designer?",
        a: `Product and app interface design starts at ${designPackages[2].price} as a fixed project. For ongoing work, you agree the weekly hours and get a written quote before the designer starts.`,
      },
      {
        q: "What is the difference between UI and UX design?",
        a: "UX is about whether people can finish what they came to do. UI is about how the screens look and respond. A product needs both: a clear path, and screens that make the path easy to follow.",
      },
      {
        q: "When should a startup hire a UI/UX designer?",
        a: "Before development starts, if you can. Changing a prototype takes hours and changing finished code takes weeks. If the product is already live, a short review is a good first job.",
      },
      {
        q: "Can the designer work with our own developers?",
        a: "Yes. They work in your Figma account, join your calls and answer questions during the build. If you need developers as well, we can add one from the same team.",
      },
    ],
  },
  {
    slug: "ai-automation-engineers",
    name: "AI automation engineers",
    select: ["AI Automation Engineer"],
    title: "Hire AI Automation Engineers & Developers | Sitechs",
    description:
      "Hire AI engineers to build agents, chatbots and automations around the tools you use. Start with one workflow, live in one to two weeks.",
    heading: "Hire AI automation engineers to take repeat work off your team",
    intro:
      "Hire someone who can look at how your team works, find the steps worth automating, and build a system that people trust and check.",
    image: { src: photo("1599585113438-291af1a8d1db"), alt: "An engineer planning a process on a whiteboard" },
    question: "What does an AI automation engineer do?",
    answer:
      "An AI automation engineer connects AI models to the tools a business already uses, so routine work happens without someone copying, reading and typing. They choose which steps AI should handle, build the workflow, add checks for mistakes, and keep it running as your tools change.",
    facts: [
      { label: "Works with", value: "OpenAI, LangChain, Pinecone, Python, n8n, Make" },
      { label: "First result", value: "One workflow live in one to two weeks" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed price", value: `One automation ${aiPackages[0].price}` },
    ],
    tasks: [
      { title: "AI calling agents", body: "Call leads, answer common questions and book the appointment." },
      { title: "Customer chatbots", body: "Answer on your website or WhatsApp from your own documents, and pass hard cases to a person." },
      { title: "Lead follow-up", body: "Reply quickly, ask the right questions and update the CRM." },
      { title: "Document processing", body: "Read invoices, forms and emails, then put the details where they belong." },
      { title: "Search over your files", body: "Let staff ask a question and get an answer with a link to the source." },
      { title: "Automatic reports", body: "Collect the numbers from each tool and send a short summary on schedule." },
    ],
    checks: [
      { q: "What should we not automate?", a: "They name steps that need judgement or happen too rarely to be worth it." },
      { q: "What happens when the AI is wrong?", a: "Unsure cases go to a person, and every action is logged so you can trace it." },
      { q: "Where does our data go?", a: "They can list each service that sees it and explain the settings that stop it being used for training." },
      { q: "What will it cost to run each month?", a: "They estimate usage from your real volume before building." },
    ],
    work: [
      { slug: "ai-calling-agent-service-agency", text: "An agent that calls leads from a spreadsheet, answers pricing questions and books the service." },
      { slug: "whatsapp-crm-bot", text: "A WhatsApp agent that lets customers create invoices and check tickets without logging in." },
    ],
    review: "AI bot integration",
    faq: [
      {
        q: "How much does it cost to hire an AI automation engineer?",
        a: `One automation is ${aiPackages[0].price} as a fixed project, and a connected set of three to five is ${aiPackages[1].price}. If you want someone on your team for longer, we quote by hours. AI usage itself is billed to your own accounts.`,
      },
      {
        q: "What is the difference between an AI engineer and an AI automation engineer?",
        a: "An AI engineer often builds or tunes models and AI products. An AI automation engineer uses existing models to improve how a business runs. If your goal is saved hours or faster replies, you want the second one.",
      },
      {
        q: "Should I hire an AI agent or a person?",
        a: "Use an AI agent for frequent tasks with clear rules, such as first replies and data entry. Keep people for judgement, negotiation and unhappy customers. The best setups give each the part they are good at.",
      },
      {
        q: "What should I automate first?",
        a: "Pick a task that happens every day, follows the same steps, and annoys someone. Avoid starting with the most complicated process in the company. A small success makes the next one easier to approve.",
      },
    ],
  },
  {
    slug: "n8n-developers",
    name: "n8n developers",
    select: ["n8n and Make Specialist"],
    title: "Hire n8n Developers & Automation Experts | Sitechs",
    description:
      "Hire an n8n developer to build, fix or document your workflows. Error alerts, self-hosting, AI steps and moves from Zapier or Make, priced first.",
    heading: "Hire an n8n developer to build workflows that keep running",
    intro:
      "Anyone can connect two apps in an afternoon. Hire an n8n developer when the workflow matters, breaks quietly, or has grown too tangled to touch.",
    image: { src: photo("1743385779347-1549dabf1320"), alt: "A notebook with a hand-drawn workflow diagram and a pen" },
    question: "What does an n8n developer do?",
    answer:
      "An n8n developer builds automations in n8n, a tool that connects apps, databases and AI models in one visual workflow. Beyond joining the steps, they handle logins, failed requests, duplicate records and alerts, and they write custom code where the ready-made blocks are not enough.",
    facts: [
      { label: "Works with", value: "n8n Cloud or self-hosted, webhooks, JavaScript, Python" },
      { label: "Also knows", value: "Make and Zapier, for teams that already use them" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed price", value: `One workflow ${aiPackages[0].price}` },
    ],
    tasks: [
      { title: "New workflows", body: "Leads, invoices, support tickets or reports moving between your apps on their own." },
      { title: "Workflow repair", body: "Find out why it stopped, fix the cause and rerun what was missed." },
      { title: "Error alerts", body: "A message with the reason and a link when something fails, so customers are not the first to notice." },
      { title: "Self-hosted setup", body: "n8n on your own server with backups, updates and access rules." },
      { title: "Zapier or Make to n8n", body: "Rebuild the workflows worth keeping, run both for a while, then switch." },
      { title: "AI steps", body: "Add a model that reads, sorts or drafts, with a person approving where it matters." },
    ],
    checks: [
      { q: "What happens if an app is down for an hour?", a: "The workflow retries, then stores what failed so nothing is lost." },
      { q: "How do you avoid creating duplicates?", a: "They check for an existing record before adding one, even when a step runs twice." },
      { q: "Where are our passwords and keys kept?", a: "In n8n's credential store, in your account, and never typed into a step." },
      { q: "Could someone else take this over?", a: "Yes. Steps are named, notes explain the odd parts, and there is a short document." },
    ],
    work: [
      { slug: "ai-email-automation", text: "A follow-up workflow that reads a Google Sheet, finds missed customers and sends reminders." },
      { slug: "ai-calling-agent-service-agency", text: "A calling flow that updates each lead, creates the booking and emails a confirmation." },
    ],
    review: "AI bot integration",
    faq: [
      {
        q: "How much does it cost to hire an n8n developer?",
        a: `A single workflow is ${aiPackages[0].price} as a fixed project, with 30 days of support. A repair is usually smaller and quoted after a look at the workflow. For regular work, you agree monthly hours.`,
        more: { href: "/blog/n8n-pricing", label: "See what n8n itself costs" },
      },
      {
        q: "Is n8n better than Zapier or Make?",
        a: "Zapier is the quickest to start with. Make is good for visual, medium-size workflows. n8n suits teams that want custom code, AI steps, or the option to run it on their own server. If your current tool does the job, we will say so.",
      },
      {
        q: "Should we use n8n Cloud or host it ourselves?",
        a: "Cloud is simpler because n8n looks after the server. Self-hosting gives you control over where data is kept, but someone has to handle updates and backups. Choose it when you have that person or a rule that requires it.",
      },
      {
        q: "Can you fix a workflow someone else built?",
        a: "Yes. We read through it, tell you what is failing and what is risky, and give you a price. Often the workflow can stay, with better error handling around it.",
      },
    ],
  },
  {
    slug: "chrome-extension-developers",
    name: "Chrome extension developers",
    select: ["Chrome Extension Developer"],
    title: "Hire Chrome Extension Developers | Sitechs",
    description:
      "Hire a Chrome extension developer for lead capture, form filling, CRM tools or a public product. Manifest V3, narrow permissions, Web Store help.",
    heading: "Hire a Chrome extension developer",
    intro:
      "Put your tool inside the page your team already has open. Hire a developer for a private team extension, a public product, or an old one that stopped working.",
    image: { src: photo("1580894908361-967195033215"), alt: "A developer checking code across two monitors in an office" },
    question: "What does a Chrome extension developer do?",
    answer:
      "A Chrome extension developer builds small programs that add features to the browser. An extension can read a page, fill in a form, save data to your CRM or show extra information beside a website. The developer also handles permissions, sign-in and the Chrome Web Store review.",
    facts: [
      { label: "Works with", value: "Manifest V3, React, TypeScript, REST APIs" },
      { label: "Runs in", value: "Chrome, Edge, Brave and Arc from one codebase" },
      { label: "Ways to hire", value: WAYS },
      { label: "Fixed prices", value: `One task ${extensionPackages[0].price}. Team extension from ${extensionPackages[1].price}` },
    ],
    tasks: [
      { title: "Lead capture", body: "Save a person or company from the page to your CRM in one click." },
      { title: "Form filling", body: "Enter the same details into supplier or government portals without retyping." },
      { title: "Page alerts", body: "Watch a price, a status or a listing and tell the right person when it changes." },
      { title: "AI side panels", body: "Summarise, translate or draft a reply next to the page someone is reading." },
      { title: "Manifest V3 moves", body: "Rebuild an extension that Chrome has switched off and get it back in the store." },
      { title: "Web Store release", body: "Listing text, screenshots, permission reasons and the review itself." },
    ],
    checks: [
      { q: "Which permissions will it ask for?", a: "The fewest that work, with a plain reason for each. Broad access slows down the review." },
      { q: "Where will our API keys be stored?", a: "On a server. Anything inside the extension can be read by whoever installs it." },
      { q: "What if the website changes its layout?", a: "They expect it, build for it, and set up a way to notice quickly." },
      { q: "Whose developer account will it be published under?", a: "Yours, so you keep the listing, the reviews and the users." },
    ],
    work: [
      { slug: "upfeeds", text: "A job alert tool that filters new listings by keyword and notifies the user on their desktop." },
      { slug: "whatsapp-crm-bot", text: "CRM actions moved into an app customers already use, which is the same idea behind a good extension." },
    ],
    faq: [
      {
        q: "How much does it cost to hire a Chrome extension developer?",
        a: `A single-task extension is ${extensionPackages[0].price}. A team extension with sign-in and up to three workflows starts at ${extensionPackages[1].price}, and a public product with billing starts at ${extensionPackages[2].price}.`,
      },
      {
        q: "Why did my Chrome extension stop working?",
        a: "It may use Manifest V2, the older extension format. Chrome 139 and later no longer run those extensions, and Google removed the remaining ones from the Web Store in August 2026. A developer can move it to Manifest V3.",
      },
      {
        q: "Can we keep the extension private to our company?",
        a: "Yes. With Google Workspace you can install it for your own staff only, and updates arrive automatically. It never has to appear in public search.",
      },
      {
        q: "How long does it take to build a Chrome extension?",
        a: "Three weeks is typical. A public release also needs a Web Store review, which usually takes a few working days and longer if the extension asks for broad access.",
      },
    ],
  },
];

export const findRole = (slug) => hireRoles.find((role) => role.slug === slug);
