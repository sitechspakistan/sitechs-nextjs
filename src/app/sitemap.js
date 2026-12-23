import caseStudies from "../data/caseStudies";
import { hireRoles } from "../data/hireRoles";
import { pages, absoluteUrl } from "../data/seo";

// Served at /sitemap.xml. New case studies and hiring pages are picked up automatically.
export default function sitemap() {
  const staticPaths = Object.entries(pages)
    .filter(([key]) => key !== "blog") // blog is hidden for now
    .map(([, page]) => page.path);
  const casePaths = caseStudies.map((cs) => `/case-studies/${cs.slug}`);
  const hirePaths = hireRoles.map((role) => `/hire/${role.slug}`);

  return [...staticPaths, ...hirePaths, ...casePaths].map((path) => ({ url: absoluteUrl(path) }));
}
