import Link from "next/link";
import PostCard from "./PostCard";
import TopicNav from "./TopicNav";
import CtaBand from "../components/services/CtaBand";
import JsonLd from "../components/JsonLd";
import RevealMotion from "../components/RevealMotion";
import { topics } from "../../data/blog";
import { getPage, pageCount } from "../../lib/blog";
import { breadcrumbSchema, collectionSchema, pages } from "../../data/seo";
import "../../styles/blog.css";

const pagePath = (page) => (page === 1 ? "/blog" : `/blog/page/${page}`);

function Pagination({ page, total }) {
  if (total < 2) return null;
  return (
    <nav className="blog-pages" aria-label="Blog pages">
      {page > 1 && (
        <Link href={pagePath(page - 1)} rel="prev">
          Newer
        </Link>
      )}
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <Link href={pagePath(n)} key={n} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined}>
          {n}
        </Link>
      ))}
      {page < total && (
        <Link href={pagePath(page + 1)} rel="next">
          Older
        </Link>
      )}
    </nav>
  );
}

// Shown until the first post is published.
function ComingSoon() {
  return (
    <div className="blog-empty">
      <h2>The first articles are on their way</h2>
      <p>Until then, these pages answer the questions we hear most.</p>
      <ul>
        {topics.map(({ service }) => (
          <li key={service.href}>
            <Link href={service.href}>{service.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The post list, shared by /blog and /blog/page/2 onwards.
export default function BlogIndex({ page }) {
  const posts = getPage(page);
  // The first page opens with the newest post large and two beside it.
  const lead = page === 1 ? posts.slice(0, 3) : [];
  const leadLayout = ["", "blog-lead--single", "blog-lead--pair"][lead.length] || "";
  const leadSize = (i) => (lead.length === 2 ? "medium" : i === 0 ? "large" : "small");
  const rest = posts.slice(lead.length);
  const path = pagePath(page);

  return (
    <main className="svc-page blog-page">
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"], ...(page > 1 ? [[`Page ${page}`, path]] : [])])} />
      {posts.length > 0 && <JsonLd data={collectionSchema({ ...pages.blog, path }, posts.map((post) => [post.title, post.path]))} />}
      <RevealMotion />

      <header className="blog-hero">
        <h1>{page === 1 ? "Guides to AI automation, websites and SEO" : `Blog, page ${page}`}</h1>
        <p>
          What things cost, what to do first, and what to avoid. Written for business owners and managers, from the projects
          we work on.
        </p>
        <TopicNav />
      </header>

      <section className="blog-list theme-light" aria-label="Articles">
        <div className="blog-list__inner">
          {posts.length === 0 && <ComingSoon />}
          {lead.length > 0 && (
            <div className={`blog-lead ${leadLayout}`}>
              {lead.map((post, i) => (
                <PostCard post={post} size={leadSize(i)} priority={i === 0} key={post.slug} />
              ))}
            </div>
          )}
          {rest.length > 0 && (
            <div className="blog-grid">
              {rest.map((post, i) => (
                <PostCard post={post} priority={page > 1 && i === 0} key={post.slug} />
              ))}
            </div>
          )}
          <Pagination page={page} total={pageCount()} />
        </div>
      </section>

      <CtaBand
        badgeText="Free, 30 minutes"
        title="Rather talk than read?"
        body="Tell us the problem you were searching about. We will say what we would do first and what it costs."
        primaryLabel="Start a project"
        primaryHref="/start-a-project"
      />
    </main>
  );
}
