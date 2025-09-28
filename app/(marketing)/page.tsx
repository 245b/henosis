import { Container } from "@/components/layout/container";
import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { Section } from "@/components/layout/section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PipelineStepper } from "@/components/sections/pipeline-stepper";
import { CodeSample } from "@/components/sections/code-sample";
import { CTABanner } from "@/components/sections/cta-banner";
import { ComparisonTable } from "@/components/sections/comparison-table";

export default function Page() {
  return (
    <div>
      <Hero />
      <Container className="mt-16">
        <SocialProof />
      </Container>
      <Section eyebrow="Capabilities" title="Focused on reproducible automation">
        <FeatureGrid />
      </Section>
      <Section eyebrow="Pipeline" title="Fixed order ensures traceability">
        <PipelineStepper />
      </Section>
      <Section eyebrow="Artifacts" title="Inspect plans with code-level fidelity">
        <CodeSample />
      </Section>
      <Section eyebrow="Contrast" title="Why teams keep Agen local">
        <ComparisonTable />
      </Section>
      <Container>
        <CTABanner />
      </Container>
    </div>
  );
}
