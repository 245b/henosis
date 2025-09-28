import path from "node:path";
import fs from "node:fs";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { compileMdxFile, getBlogSlugs, blogIndex } from "@/lib/mdx";
import { Metadata } from "next";

interface Params {
  slug: string;
}

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = blogIndex().find((entry) => entry.slug === params.slug);
  if (!post) {
    return {
      title: "Blog",
    };
  }
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    authors: [{ name: "Henosis" }],
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const fullPath = path.join(process.cwd(), "content/blog", `${params.slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    notFound();
  }
  const { content } = await compileMdxFile(fullPath);
  return <Prose>{content}</Prose>;
}
