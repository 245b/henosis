import fs from "node:fs";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import matter from "gray-matter";
import type { ReactNode } from "react";
import remarkSlug from "remark-slug";
import remarkAutolinkHeadings from "remark-autolink-headings";
import type { PluggableList } from "unified";
import { loadShiki } from "./shiki";

const DOCS_PATH = path.join(process.cwd(), "content/docs");
const BLOG_PATH = path.join(process.cwd(), "content/blog");
const CHANGELOG_PATH = path.join(process.cwd(), "content/changelog");

type FrontMatter = {
  title: string;
  description?: string;
  date?: string;
  tags?: string[];
  status?: string;
  version?: string;
};

export async function compileMdxFile(filePath: string) {
  const source = fs.readFileSync(filePath, "utf-8");
  const { content, data: frontmatter } = matter(source);
  const highlighter = await loadShiki();
  const baseComponents = (await import("../../mdx-components.tsx")).useMDXComponents({});
  const remarkPlugins: PluggableList = [remarkSlug, remarkAutolinkHeadings];

  return compileMDX<{ frontmatter: FrontMatter }>({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins,
      },
    },
    frontmatter: frontmatter as FrontMatter,
    components: {
      ...baseComponents,
      code: ({ children, className }: { children?: ReactNode; className?: string }) => {
        const content = Array.isArray(children)
          ? children.join("")
          : typeof children === "string"
            ? children
            : "";
        const lang = className?.replace("language-", "") ?? "text";
        const html = highlighter.codeToHtml(content.trim(), { lang, theme: "nord" });
        return <div dangerouslySetInnerHTML={{ __html: html }} />;
      },
    },
  });
}

function readDirRecursive(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    return fs.statSync(full).isDirectory() ? readDirRecursive(full) : [full];
  });
}

export function getDocSlugs(): string[] {
  return readDirRecursive(DOCS_PATH)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.relative(DOCS_PATH, file).replace(/\\/g, "/"))
    .map((slug) => slug.replace(/\.mdx$/, ""));
}

export function getBlogSlugs(): string[] {
  return readDirRecursive(BLOG_PATH)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.relative(BLOG_PATH, file).replace(/\\/g, "/"))
    .map((slug) => slug.replace(/\.mdx$/, ""));
}

export function getChangelogSlugs(): string[] {
  return readDirRecursive(CHANGELOG_PATH)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.relative(CHANGELOG_PATH, file).replace(/\\/g, "/"))
    .map((slug) => slug.replace(/\.mdx$/, ""));
}

export function readFrontMatter(basePath: string) {
  return readDirRecursive(basePath)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(file, "utf-8");
      const { data } = matter(raw);
      const slug = path
        .relative(basePath, file)
        .replace(/\\/g, "/")
        .replace(/\.mdx$/, "");
      return { slug, frontmatter: data as FrontMatter };
    })
    .sort((a, b) => {
      const dateA = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0;
      const dateB = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0;
      return dateB - dateA;
    });
}

export const docsIndex = () => readFrontMatter(DOCS_PATH);
export const blogIndex = () => readFrontMatter(BLOG_PATH);
export const changelogIndex = () => readFrontMatter(CHANGELOG_PATH);
