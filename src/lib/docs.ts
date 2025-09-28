import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

export type DocEntry = {
  slug: string;
  title: string;
  description?: string;
  order: number;
  headings: string[];
};

export function readDoc(slug: string) {
  const filePath = path.join(DOCS_DIR, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  return matter(source);
}

export function getDocsTree(): DocEntry[] {
  const files = fs.readdirSync(DOCS_DIR).filter((file) => file.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data, content } = readDoc(slug);
      const headings = Array.from(content.matchAll(/^###?\s+(.*)$/gm)).map(
        (match) => match[1]
      );
      return {
        slug,
        title: (data.title as string) ?? slug,
        description: data.description as string | undefined,
        order: typeof data.order === "number" ? data.order : 999,
        headings,
      } satisfies DocEntry;
    })
    .sort((a, b) => a.order - b.order);
}

export function buildDocsSearchIndex() {
  return getDocsTree().map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    description: entry.description ?? "",
    headings: entry.headings,
  }));
}
