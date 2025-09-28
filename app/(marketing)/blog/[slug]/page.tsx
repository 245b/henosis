import path from "path";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Prose } from "@/components/layout/prose";
import { mdxPaths, loadMDX } from "@/src/lib/mdx";
import { getPosts } from "@/src/lib/content";
import { formatDate } from "@/src/lib/utils";

export async function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(mdxPaths.blog, `${params.slug}.mdx`);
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
            {meta.tags && (
              <ul className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-text-dim">
                {(meta.tags as string[]).map((tag) => (
                  <li key={tag} className="rounded-full border border-ring/60 px-3 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </header>
          <Prose>{content}</Prose>
        </article>
      </Container>
    );
  } catch {
    notFound();
  }
}
