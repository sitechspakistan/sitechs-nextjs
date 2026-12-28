import Link from "next/link";
import { getTopics } from "../../lib/blog";

export default function TopicNav({ current }) {
  const topics = getTopics();
  if (!topics.length) return null;
  return (
    <nav className="blog-topics" aria-label="Blog topics">
      <Link href="/blog" aria-current={current ? undefined : "page"}>
        All articles
      </Link>
      {topics.map(({ slug, name }) => (
        <Link href={`/blog/topic/${slug}`} key={slug} aria-current={slug === current ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
