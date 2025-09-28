import { Container } from "@/components/layout/container";
import { RoadmapColumns } from "@/components/sections/roadmap-columns";

export const metadata = {
  title: "Roadmap",
};

export default function RoadmapPage() {
  return (
    <div className="space-y-16">
      <Container className="pt-16">
        <h1 className="text-4xl font-semibold text-text-primary">Public roadmap</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Track the immediate release surface alongside future enhancements. Reordering
          cards updates their staging across columns.
        </p>
      </Container>
      <Container>
        <RoadmapColumns />
      </Container>
    </div>
  );
}
