import { notFound } from "next/navigation";
import BlogIndex from "../../BlogIndex";
import { pageCount } from "../../../../lib/blog";
import { FEED_PATH, pageMeta, pages } from "../../../../data/seo";

// Page 1 is /blog itself, so this starts at 2.
export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: pageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));

export async function generateMetadata({ params }) {
  const { page } = await params;
  return pageMeta({
    title: `Blog, page ${page}: AI Automation, Websites & SEO | Sitechs`,
    description: `Page ${page} of the Sitechs blog: guides to AI automation, websites, SEO and hiring developers.`,
    path: `/blog/page/${page}`,
    feed: FEED_PATH,
  });
}

export default async function BlogListPage({ params }) {
  const page = Number((await params).page);
  if (!(page >= 2 && page <= pageCount())) notFound();
  return <BlogIndex page={page} />;
}
