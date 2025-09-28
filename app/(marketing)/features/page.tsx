import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FeatureDiagrams } from "@/components/sections/feature-diagrams";
import { PipelineStepper } from "@/components/sections/pipeline-stepper";

export const metadata = {
  title: "Features",
};

export default function FeaturesPage() {
  return (
    <div className="space-y-16">
      <Container className="pt-16">
        <h1 className="text-4xl font-semibold text-text-primary">Feature deep dive</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Agen coordinates a Planner + Checker + Builder loop with deterministic
          scheduling. Each component speaks over MCP stdio transports and respects
          workspace boundaries.
        </p>
      </Container>
      <Section eyebrow="System" title="Planner, Checker, Builder">
        <FeatureDiagrams />
      </Section>
      <Section eyebrow="Orchestration" title="Pipeline order is enforced">
        <PipelineStepper />
      </Section>
    </div>
  );
}
