import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const CHANGELOG_DIR = path.join(process.cwd(), "content", "changelog");

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags?: string[];
};

export function getPosts(dir = BLOG_DIR): Post[] {
  const files = fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(source);
      const excerpt = (data.excerpt as string) ?? content.slice(0, 160);
      return {
        slug,
        title: data.title as string,
        excerpt,
        date: data.date as string,
        tags: data.tags as string[] | undefined,
      } satisfies Post;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getChangelogEntries() {
  return getPosts(CHANGELOG_DIR);
}
