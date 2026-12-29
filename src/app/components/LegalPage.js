import Link from "next/link";
import JsonLd from "./JsonLd";
import ArticleBody from "../blog/[slug]/ArticleBody";
import Contents from "../blog/[slug]/Contents";
import { getLegalText } from "../../lib/legal";
import { formatDate } from "../../lib/blog";
import { breadcrumbSchema } from "../../data/seo";
import "../../styles/blog.css";

// Shared layout for the policy pages. `page` is an entry of `pages` in data/seo.js.
export default function LegalPage({ page }) {
  const { body, headings } = getLegalText(page.path.slice(1));
  return (
    <main className="svc-page blog-page">
      <JsonLd data={breadcrumbSchema([[page.heading, page.path]])} />
      <article>
        <header className="post-hero">
          <nav className="post-hero__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.heading}</span>
          </nav>
          <h1>{page.heading}</h1>
          <p className="post-hero__intro">{page.description}</p>
          <p className="post-hero__byline">Last updated {formatDate(page.updated)}</p>
        </header>
        <div className="post theme-light">
          <div className="post__inner">
            <Contents headings={headings} />
            <div className="post__main">
              <ArticleBody markdown={body} />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
