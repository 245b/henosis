import Link from "next/link";
import { getChangelogEntries } from "@/src/lib/content";
import { formatDate } from "@/src/lib/utils";

export function ChangelogList() {
  const entries = getChangelogEntries();
  return (
    <div className="space-y-6">
      {entries.map((entry) => (
        <article
          key={entry.slug}
          className="rounded-3xl border border-ring/60 bg-surface/70 p-6 shadow-glass"
        >
          <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              <Link href={`/changelog/${entry.slug}`}>{entry.title}</Link>
            </h2>
            <time className="text-xs uppercase tracking-[0.3em] text-text-dim">
              {formatDate(entry.date)}
            </time>
          </header>
          <p className="mt-3 text-sm text-text-dim">{entry.excerpt}</p>
          {entry.tags && (
            <ul className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-text-dim">
              {entry.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-ring/60 px-3 py-1">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}
