import caseStudies from "../data/caseStudies";
import { hireRoles } from "../data/hireRoles";
import { pages, absoluteUrl } from "../data/seo";
import { getPosts, getTopics, getAuthors, pageCount, lastChanged } from "../lib/blog";

// Served at /sitemap.xml. New case studies, hiring pages and blog posts are
// picked up automatically.
export default function sitemap() {
  const entry = (path, posts, extra) => ({
    url: absoluteUrl(path),
    ...(posts?.length && { lastModified: lastChanged(posts) }),
    ...extra,
  });

  const posts = getPosts();
  const blog = posts.length
    ? [
        entry(pages.blog.path, posts),
        ...Array.from({ length: pageCount() - 1 }, (_, i) => entry(`/blog/page/${i + 2}`)),
        ...getTopics().map((topic) => entry(`/blog/topic/${topic.slug}`, posts.filter((p) => p.topic.slug === topic.slug))),
        ...getAuthors().map((author) => entry(`/blog/author/${author.slug}`)),
        // "&" must be escaped: Next.js writes image addresses into the XML as they are.
        ...posts.map((post) => entry(post.path, [post], { images: [absoluteUrl(post.cover).replaceAll("&", "&amp;")] })),
      ]
    : [];

  return [
    ...Object.values(pages)
      .filter((page) => page !== pages.blog)
      .map((page) => entry(page.path, null, page.updated && { lastModified: page.updated })),
    ...hireRoles.map((role) => entry(`/hire/${role.slug}`)),
    ...caseStudies.map((cs) => entry(`/case-studies/${cs.slug}`)),
    ...blog,
  ];
}
