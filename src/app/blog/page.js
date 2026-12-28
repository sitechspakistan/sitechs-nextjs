import BlogIndex from "./BlogIndex";
import { getPosts } from "../../lib/blog";
import { FEED_PATH, pageMeta, pages } from "../../data/seo";

export const metadata = {
  ...pageMeta({ ...pages.blog, feed: FEED_PATH }),
  // An empty blog has nothing to rank. This lifts itself with the first post.
  ...(getPosts().length === 0 && { robots: { index: false, follow: true } }),
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
