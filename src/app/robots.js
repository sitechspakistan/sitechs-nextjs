import { SITE_URL } from "../data/seo";

// Served at /robots.txt.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        // leftovers from the old WordPress site
        // (shopdetail addresses stay crawlable so Google sees the 410 from middleware.js)
        "/wp-admin/",
        "/wp-content/",
        "/wp-includes/",
        "/wp-json/",
        "/tag/",
        "/author/",
        "/feed/",
        "/xmlrpc.php",
        "/?s=",
        "/old/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
