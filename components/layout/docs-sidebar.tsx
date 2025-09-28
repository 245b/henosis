"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsSidebar } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-ring/40 bg-surface/70 sticky top-24 hidden h-[calc(100vh-6rem)] w-64 shrink-0 overflow-y-auto rounded-2xl border p-6 shadow-card md:block">
      <nav aria-label="Docs" className="space-y-6">
        {docsSidebar.map((section) => (
          <div key={section.title}>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {section.title}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-full px-3 py-2 text-muted transition hover:text-primary",
                      pathname === item.href && "bg-surface text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
