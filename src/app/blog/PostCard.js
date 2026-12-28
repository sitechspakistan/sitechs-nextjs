import Image from "next/image";
import Link from "next/link";
import PostDate from "./PostDate";

const SIZES = {
  large: "(max-width: 900px) 100vw, 800px",
  medium: "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 420px",
  small: "(max-width: 900px) 100vw, 420px",
};

// `priority` is for the first picture on a page, so it loads without waiting.
export default function PostCard({ post, size = "medium", priority }) {
  return (
    <article className={`post-card post-card--${size}`} data-reveal="">
      <div className="post-card__image">
        <Image src={post.cover} alt={post.coverAlt} fill sizes={SIZES[size]} priority={priority} />
      </div>
      <p className="post-card__meta">
        {post.draft && <strong>Draft</strong>}
        <span>{post.topic.name}</span>
        <PostDate date={post.date} />
      </p>
      {/* The link covers the whole card (blog.css) but reads as the title alone. */}
      <h2>
        <Link href={post.path}>{post.title}</Link>
      </h2>
      {size !== "small" && <p className="post-card__text">{post.description}</p>}
    </article>
  );
}
