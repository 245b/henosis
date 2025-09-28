import path from "node:path";
import fs from "node:fs";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { compileMdxFile, getChangelogSlugs, changelogIndex } from "@/lib/mdx";
import { Metadata } from "next";

interface Params {
  slug: string;
}

export function generateStaticParams() {
  return getChangelogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const entry = changelogIndex().find((item) => item.slug === params.slug);
  return {
    title: entry?.frontmatter.title ?? "Changelog",
    description: entry?.frontmatter.tags?.join(", "),
  };
}

export default async function ChangelogEntryPage({ params }: { params: Params }) {
  const fullPath = path.join(process.cwd(), "content/changelog", `${params.slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    notFound();
  }
  const { content } = await compileMdxFile(fullPath);
  return <Prose>{content}</Prose>;
}
