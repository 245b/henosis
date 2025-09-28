import { DocsSidebar } from "./docs-sidebar";
import { Container } from "@/components/container";
import type { ReactNode } from "react";

interface DocsLayoutProps {
  children: ReactNode;
  searchSlot?: ReactNode;
}

export function DocsLayout({ children, searchSlot }: DocsLayoutProps) {
  return (
    <Container className="grid gap-12 py-16 md:grid-cols-[240px_1fr]">
      <DocsSidebar />
      <div className="space-y-10">
        {searchSlot}
        <div className="border-ring/40 bg-surface/70 rounded-2xl border p-8 shadow-card" id="main">
          {children}
        </div>
      </div>
    </Container>
  );
}
