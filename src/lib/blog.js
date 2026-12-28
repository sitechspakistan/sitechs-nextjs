// Reads the blog posts in src/content/blog. Everything runs while the site is
// built, so a mistake in a post stops the build with a clear message.
import { existsSync, readdirSync, readFileSync } from "fs";
import path from "path";
import yaml from "js-yaml";
import { topics, authors, findTopic } from "../data/blog";

const POSTS_DIR = path.join(process.cwd(), "src/content/blog");
const POSTS_PER_PAGE = 12;
const isDev = process.env.NODE_ENV === "development";

export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Markdown to plain text, for headings, word counts and structured data.
const plain = (markdown) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:[-*>]|\d+\.)\s+/gm, "")
    .replace(/[*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const withoutCode = (markdown) => markdown.replace(/^```[\s\S]*?^```/gm, "");

// Questions and answers under a "## FAQ" heading ("## n8n pricing FAQ" works too): each "### " is a question.
function readFaq(markdown) {
  const section = markdown.split(/^## /m).find((part) => /(\bfaqs?|frequently asked questions)\s*$/i.test(part.split("\n")[0]));
  if (!section) return [];
  return section
    .split(/^### /m)
    .slice(1)
    .map((part) => {
      const [question, ...answer] = part.split("\n");
      return { q: plain(question), a: plain(answer.join("\n")) };
    });
}

// Unsplash addresses are cropped to the size covers use.
const coverUrl = (cover) =>
  cover.startsWith("https://images.unsplash.com/")
    ? `${cover.split("?")[0]}?fm=jpg&fit=crop&w=1600&h=900&q=75`
    : cover;

function readPost(file) {
  const slug = file.replace(/\.md$/, "");
  const fail = (message) => {
    throw new Error(`Blog post src/content/blog/${file}: ${message}`);
  };

  const [, head, body] = readFileSync(path.join(POSTS_DIR, file), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) || [];
  if (!head) fail("the settings block between the two --- lines is missing.");

  let data;
  try {
    data = yaml.load(head, { schema: yaml.CORE_SCHEMA }); // CORE_SCHEMA keeps dates as text
  } catch (error) {
    fail(`the settings block could not be read. Put text that contains a colon in "quotes". (${error.reason})`);
  }

  for (const key of ["title", "description", "date", "topic", "cover", "coverAlt"]) {
    if (!data[key]) fail(`"${key}" is missing.`);
  }
  if (slug !== slugify(slug)) fail("use only lowercase letters, numbers and hyphens in the file name.");
  for (const key of ["date", "updated"]) {
    if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) fail(`write "${key}" as YYYY-MM-DD.`);
  }
  const topic = findTopic(data.topic) || fail(`unknown topic "${data.topic}". Use one of: ${topics.map((t) => t.slug).join(", ")}.`);
  const authorSlug = data.author || "sitechs";
  if (!authors[authorSlug]) fail(`unknown author "${authorSlug}". Add them in src/data/blog.js.`);
  if (data.cover.startsWith("/") && !existsSync(path.join(process.cwd(), "public", data.cover))) fail(`cover image not found: public${data.cover}`);

  const text = withoutCode(body);
  if (/^# /m.test(text)) fail('start headings at "## ". The title is already the page\'s main heading.');
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(([, heading]) => ({ text: plain(heading), id: slugify(plain(heading)) }));
  if (new Set(headings.map((h) => h.id)).size < headings.length) fail("two ## headings are the same.");

  const words = plain(text).split(" ").length;
  return {
    slug,
    path: `/blog/${slug}`,
    title: data.title,
    seoTitle: data.seoTitle || data.title,
    description: data.description,
    date: data.date,
    updated: data.updated,
    draft: data.draft === true,
    topic,
    author: { slug: authorSlug, ...authors[authorSlug] },
    cover: coverUrl(data.cover),
    coverAlt: data.coverAlt,
    takeaways: data.takeaways || [],
    body,
    headings,
    faq: readFaq(text),
    words,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

let cache;

// Newest first. Drafts show on your own computer and never on the live site.
// Files that start with "_" are ignored.
export function getPosts() {
  if (cache && !isDev) return cache;
  cache = readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readPost)
    .filter((post) => isDev || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  return cache;
}

export const getPost = (slug) => getPosts().find((post) => post.slug === slug);

// Topics that have at least one post.
export const getTopics = () => topics.filter((topic) => getPosts().some((post) => post.topic.slug === topic.slug));

// People (not the company) who have at least one post.
export const getAuthors = () =>
  Object.entries(authors)
    .map(([slug, author]) => ({ slug, ...author }))
    .filter((author) => author.person && getPosts().some((post) => post.author.slug === author.slug));

export const pageCount = () => Math.max(1, Math.ceil(getPosts().length / POSTS_PER_PAGE));
export const getPage = (page) => getPosts().slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

// Same topic first, then the newest of the rest.
export function getRelated(post, count = 3) {
  const others = getPosts().filter((other) => other.slug !== post.slug);
  const sameTopic = (other) => other.topic.slug === post.topic.slug;
  return [...others.filter(sameTopic), ...others.filter((other) => !sameTopic(other))].slice(0, count);
}

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

// Newest change on a list of posts, for the sitemap.
export const lastChanged = (posts) => posts.map((post) => post.updated || post.date).sort().at(-1);
