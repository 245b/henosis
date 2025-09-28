import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DOCS_ROOT = path.join(process.cwd(), "content/docs");

export type SearchEntry = {
  slug: string;
  title: string;
  description?: string;
  body: string;
};

export function buildDocsSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const stack = [DOCS_ROOT];
  while (stack.length) {
    const dir = stack.pop()!;
    for (const item of fs.readdirSync(dir)) {
      const full = path.join(dir, item);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        stack.push(full);
        continue;
      }
      if (!full.endsWith(".mdx")) continue;
      const raw = fs.readFileSync(full, "utf-8");
      const { content, data } = matter(raw);
      const slug = path
        .relative(DOCS_ROOT, full)
        .replace(/\\/g, "/")
        .replace(/\.mdx$/, "");
      entries.push({
        slug,
        title: data.title ?? slug,
        description: data.description,
        body: content,
      });
    }
  }
  return entries;
}
