"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocEntry } from "@/src/lib/docs";
import { DocsSearch } from "@/components/sections/docs-search";
import { cn } from "@/src/lib/utils";

export function DocsSidebar({ docs }: { docs: DocEntry[] }) {
  const pathname = usePathname();

  return (
    <aside className="space-y-6">
      <DocsSearch />
      <nav className="space-y-2">
        {docs.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className={cn(
              "block rounded-xl border border-transparent px-4 py-3 text-sm transition-colors hover:border-ember hover:text-text-primary",
              pathname === `/docs/${doc.slug}` && "border-ember text-text-primary"
            )}
          >
            <span className="block text-sm font-medium text-text-primary">
              {doc.title}
            </span>
            {doc.description && (
              <span className="text-xs text-text-dim">{doc.description}</span>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
