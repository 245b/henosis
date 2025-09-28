import { Container } from "@/components/layout/container";
import { DocsSidebar } from "@/components/sections/docs-sidebar";
import { getDocsTree } from "@/src/lib/docs";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const docs = getDocsTree();
  return (
    <div className="py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[280px,1fr]">
          <DocsSidebar docs={docs} />
          <div>{children}</div>
        </div>
      </Container>
    </div>
  );
}
