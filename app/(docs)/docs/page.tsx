import { Metadata } from "next";
import DocContent from "@/content/docs/index.mdx";
import { Prose } from "@/components/prose";

export const metadata: Metadata = {
  title: "Docs",
  description: "Start with Agen documentation.",
};

export default function DocsIndexPage() {
  return (
    <Prose>
      <DocContent />
    </Prose>
  );
}
