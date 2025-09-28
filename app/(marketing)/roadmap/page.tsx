import { Metadata } from "next";
import { Container } from "@/components/container";
import { RoadmapColumns } from "@/components/sections/roadmap-columns";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Track Agen delivery across Now, Next, Later milestones.",
};

export default function RoadmapPage() {
  return (
    <div className="space-y-16 py-16">
      <Container className="space-y-4">
        <h1 className="text-4xl font-semibold text-primary">Public roadmap</h1>
        <p className="text-sm text-muted">
          Plan out your adoption with a transparent schedule of features under development.
        </p>
      </Container>
      <Container>
        <RoadmapColumns />
      </Container>
    </div>
  );
}
