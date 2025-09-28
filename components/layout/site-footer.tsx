import Link from "next/link";
import { Container } from "@/components/container";
import { legalRoutes, socialLinks } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="border-ring/40 bg-surface/60 mt-24 border-t">
      <Container className="flex flex-col gap-12 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Henosis</p>
          <p className="mt-2 text-xs text-muted">
            Agen — local-first terminal agent that plans, researches, and builds.
          </p>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
          <nav aria-label="Legal" className="flex gap-4 text-sm text-muted">
            {legalRoutes.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Social" className="flex gap-4 text-sm text-muted">
            {socialLinks.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="mailto:newsletter@henosis.example.com"
            className="hover:text-amber/80 text-sm text-amber"
          >
            Join the newsletter
          </a>
        </div>
      </Container>
      <Container className="pb-8 text-xs text-muted">
        © {new Date().getFullYear()} Henosis Labs. All rights reserved.
      </Container>
    </footer>
  );
}
