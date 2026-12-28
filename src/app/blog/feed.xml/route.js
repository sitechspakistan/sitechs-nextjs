import { getPosts } from "../../../lib/blog";
import { FEED_PATH, absoluteUrl, pages } from "../../../data/seo";

// The RSS feed, at /blog/feed.xml. Search engines, news readers and tools such
// as n8n use it to notice new posts.
export const dynamic = "force-static";

const escape = (text) => text.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function GET() {
  const items = getPosts()
    .slice(0, 30)
    .map(
      (post) => `
    <item>
      <title>${escape(post.title)}</title>
      <link>${absoluteUrl(post.path)}</link>
      <guid>${absoluteUrl(post.path)}</guid>
      <description>${escape(post.description)}</description>
      <category>${escape(post.topic.name)}</category>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sitechs blog</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>${escape(pages.blog.description)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl(FEED_PATH)}" rel="self" type="application/rss+xml"/>${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
