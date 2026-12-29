// Policy pages: the text is Markdown in src/content/legal, titles are in data/seo.js.
import { readFileSync } from "fs";
import path from "path";
import { slugify } from "./blog";

export function getLegalText(file) {
  const body = readFileSync(path.join(process.cwd(), "src/content/legal", `${file}.md`), "utf8");
  const headings = [...body.matchAll(/^## (.+)$/gm)].map(([, text]) => ({ id: slugify(text), text }));
  return { body, headings };
}
