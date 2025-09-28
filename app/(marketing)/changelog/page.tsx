import { Container } from "@/components/layout/container";
import { ChangelogList } from "@/components/sections/changelog-list";

export const metadata = {
  title: "Changelog",
};

export default function ChangelogPage() {
  return (
    <Container className="space-y-12 pt-16">
      <div>
        <h1 className="text-4xl font-semibold text-text-primary">Changelog</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Track the incremental releases and fixes across Agen.
        </p>
      </div>
      <ChangelogList />
    </Container>
  );
}
