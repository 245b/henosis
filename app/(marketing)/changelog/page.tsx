import Link from "next/link";
import { Metadata } from "next";
import { Container } from "@/components/container";
import { changelogIndex } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Track Agen releases and updates.",
};

export default function ChangelogPage() {
  const entries = changelogIndex();

  return (
    <div className="py-16">
      <Container className="space-y-6">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Changelog</h1>
          <p className="text-sm text-muted">
            Versioned release notes with deterministic artifacts.
          </p>
        </div>
        <div className="space-y-6">
          {entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/changelog/${entry.slug}`}
              className="border-ring/40 bg-surface/70 hover:border-amber/50 block rounded-2xl border p-6 shadow-card"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted">
                <span>{formatDate(entry.frontmatter.date ?? new Date())}</span>
                <span>{entry.frontmatter.version}</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-primary">{entry.frontmatter.title}</h2>
              <p className="mt-2 text-sm text-muted">{entry.frontmatter.tags?.join(", ")}</p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
