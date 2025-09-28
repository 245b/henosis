import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import matter from "gray-matter";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { remarkCodeHike } from "./remark-code-hike";

const DOCS_PATH = path.join(process.cwd(), "content", "docs");
const BLOG_PATH = path.join(process.cwd(), "content", "blog");
const CHANGELOG_PATH = path.join(process.cwd(), "content", "changelog");

export type MDXContent = {
  meta: Record<string, any>;
  content: React.ReactNode;
};

export async function loadMDX(filePath: string) {
  const source = await fs.promises.readFile(filePath, "utf-8");
  const { content, data } = matter(source);

  const result = await compileMDX({
    source: content,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkCodeHike],
        rehypePlugins: [],
      },
    },
  });

  return {
    meta: data,
    content: result.content,
  } satisfies MDXContent;
}

export const mdxPaths = {
  docs: DOCS_PATH,
  blog: BLOG_PATH,
  changelog: CHANGELOG_PATH,
};
