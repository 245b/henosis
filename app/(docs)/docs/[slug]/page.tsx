import path from "path";
import { notFound } from "next/navigation";
import { loadMDX, mdxPaths } from "@/src/lib/mdx";
import { Prose } from "@/components/layout/prose";
import { getDocsTree } from "@/src/lib/docs";

export async function generateStaticParams() {
  return getDocsTree()
    .filter((doc) => doc.slug !== "index")
    .map((doc) => ({ slug: doc.slug }));
}

export default async function DocPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(mdxPaths.docs, `${params.slug}.mdx`);
  try {
    const { content } = await loadMDX(filePath);
    return <Prose>{content}</Prose>;
  } catch {
    notFound();
  }
}
