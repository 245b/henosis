import { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PipelineStepper } from "@/components/sections/pipeline-stepper";
import { CodeSample } from "@/components/sections/code-sample";
import { SignupBanner } from "@/components/sections/signup-banner";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Agen — local-first terminal agent",
  description: "Deterministic planning pipeline built for Desktop workspaces.",
};

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Hero />
      <SocialProof />
      <FeatureGrid />
      <PipelineStepper />
      <ComparisonTable />
      <CodeSample />
      <SignupBanner />
      <CtaBanner />
    </div>
  );
}
