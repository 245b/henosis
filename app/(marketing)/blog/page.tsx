import { Container } from "@/components/layout/container";
import { BlogList } from "@/components/sections/blog-list";

export const metadata = {
  title: "Blog",
};

export default function BlogIndexPage() {
  return (
    <Container className="space-y-12 pt-16">
      <div>
        <h1 className="text-4xl font-semibold text-text-primary">Blog</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Release notes, integration guides, and operator dispatches for Agen.
        </p>
      </div>
      <BlogList />
    </Container>
  );
}
