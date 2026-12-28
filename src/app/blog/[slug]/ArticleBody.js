import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "../../../lib/blog";

const textOf = (node) => (node.type === "text" ? node.value : (node.children || []).map(textOf).join(""));

// How each part of a Markdown post is drawn.
const components = {
  // The same id as in the contents list (see headings in lib/blog.js).
  h2: ({ node, children }) => <h2 id={slugify(textOf(node))}>{children}</h2>,
  a: ({ href, children }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : href.startsWith("#") ? (
      <a href={href}>{children}</a>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  // ![description](/assets/blog/file.jpg "Optional caption")
  img: ({ src, alt, title }) => (
    <span className="post-figure">
      <Image src={src} alt={alt || ""} width={1600} height={900} sizes="(max-width: 760px) 100vw, 760px" />
      {title && <span className="post-figure__caption">{title}</span>}
    </span>
  ),
  // Wide tables scroll sideways inside their own box on phones.
  table: ({ children }) => (
    <div className="post-table" tabIndex={0} role="region" aria-label="Table">
      <table>{children}</table>
    </div>
  ),
};

export default function ArticleBody({ markdown }) {
  return (
    <div className="post-body">
      <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
        {markdown}
      </Markdown>
    </div>
  );
}
