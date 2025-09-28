import path from "path";
import { loadMDX, mdxPaths } from "@/src/lib/mdx";
import { Prose } from "@/components/layout/prose";

export const metadata = {
  title: "Docs",
};

export default async function DocsIndexPage() {
  const filePath = path.join(mdxPaths.docs, "index.mdx");
  const { content } = await loadMDX(filePath);
  return <Prose>{content}</Prose>;
}
