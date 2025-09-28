import { Container } from "@/components/layout/container";
import { PipelineStepper } from "@/components/sections/pipeline-stepper";

export const metadata = {
  title: "How it works",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-16">
      <Container className="pt-16">
        <h1 className="text-4xl font-semibold text-text-primary">Fixed pipeline</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Desktop-Commander → Context7 → DuckDuckGo → SequentialThinking (30 minutes) →
          Filesystem → Review → Memory. Each step produces signed artifacts and feeds the
          next.
        </p>
      </Container>
      <Container>
        <PipelineStepper />
      </Container>
    </div>
  );
}
