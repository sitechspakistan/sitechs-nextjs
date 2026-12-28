import Image from "next/image";
import { notFound } from "next/navigation";
import PostCard from "../../PostCard";
import JsonLd from "../../../components/JsonLd";
import RevealMotion from "../../../components/RevealMotion";
import { getAuthors, getPosts } from "../../../../lib/blog";
import { pageMeta, breadcrumbSchema, profileSchema } from "../../../../data/seo";
import "../../../../styles/blog.css";

// One page per named person in data/blog.js, once they have a published post.
export const dynamicParams = false;
export const generateStaticParams = () => getAuthors().map(({ slug }) => ({ author: slug }));

const find = async (params) => {
  const { author: slug } = await params;
  return getAuthors().find((author) => author.slug === slug);
};
const pathFor = (author) => `/blog/author/${author.slug}`;

export async function generateMetadata({ params }) {
  const author = await find(params);
  if (!author) return {};
  return pageMeta({
    title: `${author.name}, ${author.role} | Sitechs`,
    description: `Articles by ${author.name}, ${author.role} at Sitechs. ${author.bio}`.slice(0, 158),
    path: pathFor(author),
  });
}

export default async function AuthorPage({ params }) {
  const author = await find(params);
  if (!author) notFound();
  const posts = getPosts().filter((post) => post.author.slug === author.slug);

  return (
    <main className="svc-page blog-page">
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [author.name, pathFor(author)]])} />
      <JsonLd data={profileSchema(author)} />
      <RevealMotion />

      <header className="blog-hero blog-hero--author">
        {author.photo && <Image src={author.photo} alt={author.name} width={120} height={120} priority />}
        <h1>{author.name}</h1>
        <p>{author.role} at Sitechs</p>
        <p>{author.bio}</p>
        {author.links && (
          <p className="blog-hero__links">
            {author.links.map((href) => (
              <a href={href} target="_blank" rel="me noopener noreferrer" key={href}>
                {new URL(href).hostname.replace("www.", "")}
              </a>
            ))}
          </p>
        )}
      </header>

      <section className="blog-list theme-light" aria-label={`Articles by ${author.name}`}>
        <div className="blog-list__inner">
          <div className="blog-grid">
            {posts.map((post) => (
              <PostCard post={post} key={post.slug} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
