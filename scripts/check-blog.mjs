// Checks posts in src/content/blog before you publish them:
//   npm run blog:check                 every post
//   npm run blog:check -- my-post      one post
// "Fix" stops a post from working well in search. "Tip" is worth a look.
import { existsSync, readdirSync, readFileSync } from "fs";
import yaml from "js-yaml";

const DIR = "src/content/blog";
const read = (file) => readFileSync(file, "utf8");
const files = readdirSync(DIR).filter((file) => file.endsWith(".md") && !file.startsWith("_"));

// Every address an article can link to.
const slugsIn = (file) => [...read(file).matchAll(/^\s+slug: "([^"]+)"/gm)].map((match) => match[1]);
const topics = slugsIn("src/data/blog.js");
const known = new Set([
  "/",
  ...readdirSync("src/app", { recursive: true })
    .filter((file) => file.endsWith("page.js") && !file.includes("[") && !file.startsWith("-"))
    .map((file) => `/${file.replace(/\/?page\.js$/, "")}`),
  ...slugsIn("src/data/hireRoles.js").map((slug) => `/hire/${slug}`),
  ...slugsIn("src/data/caseStudies.js").map((slug) => `/case-studies/${slug}`),
  ...topics.map((slug) => `/blog/topic/${slug}`),
  ...files.map((file) => `/blog/${file.slice(0, -3)}`),
]);

function check(file) {
  const fix = [];
  const tip = [];
  const [, head = "", body = ""] = read(`${DIR}/${file}`).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) || [];
  let post;
  try {
    post = yaml.load(head, { schema: yaml.CORE_SCHEMA }) || {};
  } catch (error) {
    return { fix: [`The settings block could not be read: ${error.reason}`], tip };
  }

  for (const key of ["title", "description", "date", "topic", "cover", "coverAlt"]) if (!post[key]) fix.push(`"${key}" is missing.`);
  if (post.topic && !topics.includes(post.topic)) fix.push(`Unknown topic "${post.topic}".`);
  if (post.cover?.startsWith("/") && !existsSync(`public${post.cover}`)) fix.push(`Cover image not found: public${post.cover}`);
  if (post.date > new Date(Date.now() + 864e5).toISOString()) fix.push(`The date ${post.date} is in the future.`);

  const title = post.seoTitle || post.title || "";
  if (title.length > 60) fix.push(`Google title is ${title.length} characters. Add a "seoTitle" of 60 or fewer.`);
  const length = (post.description || "").length;
  if (length > 160) fix.push(`Description is ${length} characters. Keep it to 160.`);
  else if (length < 110) tip.push(`Description is ${length} characters. Use up to 160.`);
  if (file.length > 63) tip.push("The file name is long. Three to six words is plenty.");
  if (!post.takeaways?.length) tip.push('Add "takeaways": two to four lines that answer the question.');

  const text = body.replace(/^```[\s\S]*?^```/gm, "");
  if (/^# /m.test(text)) fix.push('Use "## " for headings. The title is already the main heading.');
  if ((text.match(/^## /gm) || []).length < 2) tip.push('Break the article up with at least two "## " headings.');
  if (/^!\[\s*\]\(/m.test(text)) fix.push("A picture has no description: ![describe it here](...)");

  const links = [...text.matchAll(/(!?)\[[^\]]*\]\(([^)\s]+)/g)];
  for (const [, image, url] of links) {
    if (!url.startsWith("/")) continue;
    const path = url.split("#")[0].replace(/(.)\/$/, "$1");
    if (image ? !existsSync(`public${url}`) : !known.has(path)) fix.push(`${image ? "Picture not found" : "Broken link"}: ${url}`);
  }
  const internal = links.filter(([, image, url]) => !image && url.startsWith("/"));
  if (internal.length < 2) tip.push("Link to at least two of your own pages: a service and another article.");

  const words = text.split(/\s+/).length;
  if (words < 600) tip.push(`About ${words} words. Fine for a simple question, thin for a broad one.`);
  if (/lorem ipsum|TODO|TBC/.test(body)) fix.push("There is placeholder text left in the article.");
  return { fix, tip, draft: post.draft === true };
}

const only = process.argv[2]?.replace(/\.md$/, "");
const chosen = files.filter((file) => !only || file === `${only}.md`);
if (!chosen.length) console.log(only ? `No post called ${only}.md` : "No posts yet.");

let failed = Boolean(only && !chosen.length);
for (const file of chosen) {
  const { fix, tip, draft } = check(file);
  failed ||= fix.length > 0;
  console.log(`\n${file}${draft ? " (draft)" : ""}${fix.length + tip.length ? "" : ": ready"}`);
  fix.forEach((message) => console.log(`  Fix  ${message}`));
  tip.forEach((message) => console.log(`  Tip  ${message}`));
}
process.exit(failed ? 1 : 0);
