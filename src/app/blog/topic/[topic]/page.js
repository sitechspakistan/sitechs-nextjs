import { notFound } from "next/navigation";
import PostCard from "../../PostCard";
import ServiceCard from "../../ServiceCard";
import TopicNav from "../../TopicNav";
import JsonLd from "../../../components/JsonLd";
import RevealMotion from "../../../components/RevealMotion";
import { getPosts, getTopics } from "../../../../lib/blog";
import { FEED_PATH, pageMeta, breadcrumbSchema, collectionSchema } from "../../../../data/seo";
import "../../../../styles/blog.css";

// Only topics with a published post have a page, so none is ever empty.
export const dynamicParams = false;
export const generateStaticParams = () => getTopics().map(({ slug }) => ({ topic: slug }));

const find = async (params) => {
  const { topic: slug } = await params;
  return getTopics().find((topic) => topic.slug === slug);
};
const metaFor = ({ slug, title, description }) => ({ title, description, path: `/blog/topic/${slug}`, feed: FEED_PATH });

export async function generateMetadata({ params }) {
  const topic = await find(params);
  return topic ? pageMeta(metaFor(topic)) : {};
}

export default async function TopicPage({ params }) {
  const topic = await find(params);
  if (!topic) notFound();
  const posts = getPosts().filter((post) => post.topic.slug === topic.slug);
  const meta = metaFor(topic);

  return (
    <main className="svc-page blog-page">
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [topic.name, meta.path]])} />
      <JsonLd data={collectionSchema(meta, posts.map((post) => [post.title, post.path]))} />
      <RevealMotion />

      <header className="blog-hero">
        <h1>{topic.heading}</h1>
        <p>{topic.intro}</p>
        <TopicNav current={topic.slug} />
      </header>

      <section className="blog-list theme-light" aria-label="Articles">
        <div className="blog-list__inner">
          <div className="blog-grid">
            {posts.map((post, i) => (
              <PostCard post={post} priority={i === 0} key={post.slug} />
            ))}
          </div>
          <ServiceCard service={topic.service} />
        </div>
      </section>
    </main>
  );
}
