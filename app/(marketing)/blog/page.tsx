import Link from "next/link";
import { Metadata } from "next";
import { Container } from "@/components/container";
import { blogIndex } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Updates from the Henosis team.",
};

export default function BlogIndexPage() {
  const posts = blogIndex();

  return (
    <div className="py-16">
      <Container className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Blog</h1>
          <p className="text-sm text-muted">
            Research notes, release retrospectives, and architecture dives.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="border-ring/40 bg-surface/70 hover:border-amber/50 rounded-2xl border p-6 shadow-card"
            >
              <p className="text-xs uppercase tracking-wide text-muted">
                {formatDate(post.frontmatter.date ?? new Date())}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-primary">{post.frontmatter.title}</h2>
              <p className="mt-2 text-sm text-muted">{post.frontmatter.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
