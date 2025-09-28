import { DocsLayout } from "@/components/layout/docs-layout";
import { buildDocsSearchIndex } from "@/lib/search";
import { DocsSearch } from "@/components/layout/docs-search";

export default async function DocsLayoutWrapper({ children }: { children: React.ReactNode }) {
  const entries = buildDocsSearchIndex();
  return <DocsLayout searchSlot={<DocsSearch entries={entries} />}>{children}</DocsLayout>;
}
