import path from "path";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Prose } from "@/components/layout/prose";
import { mdxPaths, loadMDX } from "@/src/lib/mdx";
import { getChangelogEntries } from "@/src/lib/content";
import { formatDate } from "@/src/lib/utils";

export async function generateStaticParams() {
  return getChangelogEntries().map((entry) => ({ slug: entry.slug }));
}

export default async function ChangelogEntryPage({
  params,
}: {
  params: { slug: string };
}) {
  const filePath = path.join(mdxPaths.changelog, `${params.slug}.mdx`);
  try {
    const { meta, content } = await loadMDX(filePath);
    return (
      <Container className="pt-16">
        <article className="space-y-10">
          <header>
            <p className="text-xs uppercase tracking-[0.3em] text-text-dim">
              {formatDate(meta.date as string)}
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-text-primary">
              {meta.title as string}
            </h1>
          </header>
          <Prose>{content}</Prose>
        </article>
      </Container>
    );
  } catch {
    notFound();
  }
}
