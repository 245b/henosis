import path from "node:path";
import fs from "node:fs";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { compileMdxFile, getDocSlugs } from "@/lib/mdx";

interface Params {
  slug: string[];
}

export function generateStaticParams() {
  return getDocSlugs()
    .filter((slug) => slug !== "index")
    .map((slug) => ({ slug: slug.split("/") }));
}

export default async function DocPage({ params }: { params: Params }) {
  const slug = params.slug?.join("/") ?? "";
  const fullPath = path.join(process.cwd(), "content/docs", `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    notFound();
  }

  const { content } = await compileMdxFile(fullPath);

  return <Prose>{content}</Prose>;
}
