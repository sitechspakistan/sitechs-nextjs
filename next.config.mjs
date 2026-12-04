/** @type {import('next').NextConfig} */

// Addresses from the previous website, still indexed by Google, sent to their
// closest page on this one with a permanent redirect.
const moved = {
  "/services/ai-automations": [
    "/ai-automations",
    "/services/ai-automation",
    "/services/automation-tools",
    "/ai-booking-agent",
  ],
  "/services/website-development": ["/web-development", "/services/web-development", "/services/app-development"],
  "/services/website-design": ["/services/ui-ux", "/logo-branding"],
  "/start-a-project": ["/chat-with-us", "/contact-us"],
  "/blog": ["/blog/what-makes-a-saas-product-succeed", "/blog/how-ai-automation-is-transforming-small-businesses-in-2025"],
};

const nextConfig = {
  async redirects() {
    return Object.entries(moved).flatMap(([destination, sources]) =>
      sources.map((source) => ({ source, destination, permanent: true }))
    );
  },
};

export default nextConfig;
