import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "./ArticleBody";
import Contents from "./Contents";
import PostCard from "../PostCard";
import PostDate from "../PostDate";
import ServiceCard from "../ServiceCard";
import JsonLd from "../../components/JsonLd";
import RevealMotion from "../../components/RevealMotion";
import { getPosts, getPost, getRelated } from "../../../lib/blog";
import { FEED_PATH, pageMeta, articleSchema, breadcrumbSchema, faqSchema } from "../../../data/seo";
import "../../../styles/blog.css";

export const dynamicParams = false; // any other address is a 404
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

const SUFFIX = " | Sitechs";

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { seoTitle, description, path, cover, coverAlt, date, updated, topic, author } = post;
  return {
    ...pageMeta({
      // Google cuts titles at about 60 characters, so the name is the first to go.
      title: seoTitle.length + SUFFIX.length <= 60 ? seoTitle + SUFFIX : seoTitle,
      description,
      path,
      image: { url: cover, alt: coverAlt },
      type: "article",
      article: { publishedTime: date, modifiedTime: updated || date, section: topic.name, authors: [author.name] },
      feed: FEED_PATH,
    }),
    authors: [{ name: author.name }],
  };
}

function Byline({ post }) {
  const { author, date, updated, minutes } = post;
  return (
    <p className="post-hero__byline">
      <span>
        By {author.person ? <Link href={`/blog/author/${author.slug}`} rel="author">{author.name}</Link> : author.name}
      </span>
      <span>
        <PostDate date={date} />
      </span>
      {updated && updated !== date && (
        <span>
          Updated <PostDate date={updated} />
        </span>
      )}
      <span>{minutes} min read</span>
    </p>
  );
}

function AuthorCard({ author }) {
  return (
    <aside className="post-author" aria-label="About the author">
      {author.photo && <Image src={author.photo} alt="" width={64} height={64} />}
      <div>
        <p className="post-author__name">
          {author.person ? <Link href={`/blog/author/${author.slug}`}>{author.name}</Link> : author.name}
          <span>{author.role}</span>
        </p>
        <p>{author.bio}</p>
      </div>
    </aside>
  );
}

export default async function BlogPostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { title, description, path, topic, cover, coverAlt, takeaways, headings, faq } = post;
  const topicPath = `/blog/topic/${topic.slug}`;
  const related = getRelated(post);
  const hasContents = headings.length > 1;

  return (
    <main className="svc-page blog-page">
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [topic.name, topicPath], [title, path]])} />
      <JsonLd
        data={articleSchema({
          type: "BlogPosting",
          path,
          headline: title,
          description,
          image: cover,
          section: topic.name,
          datePublished: post.date,
          dateModified: post.updated,
          author: post.author,
          words: post.words,
        })}
      />
      {faq.length > 0 && <JsonLd data={faqSchema(faq)} />}
      <RevealMotion />

      <article>
        <header className="post-hero">
          <nav className="post-hero__crumbs" aria-label="Breadcrumb">
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <Link href={topicPath}>{topic.name}</Link>
          </nav>
          {post.draft && <p className="post-hero__draft">Draft: only visible on your computer</p>}
          <h1>{title}</h1>
          <p className="post-hero__intro">{description}</p>
          <Byline post={post} />
        </header>

        <div className="post theme-light">
          <div className="post__cover">
            <Image src={cover} alt={coverAlt} width={1600} height={900} sizes="(max-width: 1240px) 100vw, 1200px" priority />
          </div>
          <div className={`post__inner${hasContents ? "" : " post__inner--plain"}`}>
            {takeaways.length > 0 && (
              <section className="post-takeaways" aria-label="The short answer">
                <p>The short answer</p>
                <ul>
                  {takeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
            {hasContents && <Contents headings={headings} />}
            <div className="post__main">
              <ArticleBody markdown={post.body} />
              <AuthorCard author={post.author} />
            </div>
          </div>
          <div className="post__service">
            <ServiceCard service={topic.service} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="blog-related">
          <h2>Keep reading</h2>
          <div className="blog-grid">
            {related.map((item) => (
              <PostCard post={item} key={item.slug} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
