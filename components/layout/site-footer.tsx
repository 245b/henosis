import Link from "next/link";
import { formatDate } from "@/src/lib/utils";

const year = new Date().getFullYear();

const links = {
  product: [
    { href: "/features", label: "Features" },
    { href: "/how-it-works", label: "Pipeline" },
    { href: "/pricing", label: "Pricing" },
  ],
  company: [
    { href: "/roadmap", label: "Roadmap" },
    { href: "/blog", label: "Blog" },
    { href: "/changelog", label: "Changelog" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-ring/50 bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-sm uppercase tracking-[0.2em] text-text-dim">Henosis</p>
          <p className="mt-4 max-w-sm text-sm text-text-dim">
            Agen — local-first terminal agent that plans, researches, and builds.
            MCP-native. Filesystem-aware. Review-driven.
          </p>
          <a
            href="mailto:press@henosis.example.com"
            className="mt-6 inline-flex rounded-full border border-ring px-4 py-2 text-sm text-text-primary transition-colors hover:border-ember hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            press@henosis.example.com
          </a>
        </div>
        {Object.entries(links).map(([section, items]) => (
          <div key={section}>
            <p className="text-sm font-semibold text-text-primary">
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-text-dim">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ring/40 bg-background/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-text-dim md:flex-row md:items-center md:justify-between">
          <span>© {year} Henosis. All rights reserved.</span>
          <span>Release channel: {formatDate("2024-11-15")}</span>
        </div>
      </div>
    </footer>
  );
}
