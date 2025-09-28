import Link from "next/link";
import { getPosts } from "@/src/lib/content";
import { formatDate } from "@/src/lib/utils";

export function BlogList() {
  const posts = getPosts();
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <article
          key={post.slug}
          className="rounded-3xl border border-ring/60 bg-surface/70 p-6 shadow-glass"
        >
          <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <time className="text-xs uppercase tracking-[0.3em] text-text-dim">
              {formatDate(post.date)}
            </time>
          </header>
          <p className="mt-3 text-sm text-text-dim">{post.excerpt}</p>
          {post.tags && (
            <ul className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-text-dim">
              {post.tags.map((tag) => (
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
