/** @type {import('next').NextConfig} */

// Addresses from the previous website, still indexed by Google, sent to their
// closest page on this one with a permanent redirect.
const moved = {
  // Old home page addresses. These run before middleware.js, so only the bare
  // /index.php is redirected; the spam URLs under it still answer 410 Gone.
  "/": ["/home", "/index.php"],
  "/services/ai-automations": [
    "/ai-automations",
    "/services/ai-automation",
    "/services/automation-tools",
    "/ai-booking-agent",
    "/blog/small-businesses-ai-automation-compete-big-brands",
  ],
  "/services/website-development": ["/web-development", "/services/web-development", "/services/app-development"],
  "/services/website-design": ["/services/ui-ux", "/logo-branding"],
  "/start-a-project": ["/chat-with-us", "/contact-us"],
  "/blog": ["/blog/what-makes-a-saas-product-succeed", "/blog/how-ai-automation-is-transforming-small-businesses-in-2025"],
  // Renamed case studies.
  "/case-studies/ai-email-automation": ["/case-studies/automated-ai-follow-up-agent"],
  "/case-studies/vezyon-dashboard": ["/case-studies/smart-office-management-system"],
  "/case-studies/whatsapp-crm-bot": ["/case-studies/zoop-whatsapp-ai-agent-for-crm-automation"],
};

const nextConfig = {
  // Stock photos on /hire and the blog. Next.js resizes and caches them.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Google crawls the font files and lists them as "not indexed". This tells it
  // they are not pages. Browsers still load them as usual.
  async headers() {
    return [
      {
        source: "/_next/static/media/:file(.*\\.woff2)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return Object.entries(moved).flatMap(([destination, sources]) =>
      sources.map((source) => ({ source, destination, permanent: true }))
    );
  },
};

export default nextConfig;
