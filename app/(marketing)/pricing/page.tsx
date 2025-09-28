import { Metadata } from "next";
import { Container } from "@/components/container";
import { PricingTable } from "@/components/sections/pricing";
import { PricingFaq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Choose a plan for Agen's deterministic automation pipeline.",
};

export default function PricingPage() {
  return (
    <div className="space-y-16 py-16">
      <Container className="space-y-4">
        <h1 className="text-4xl font-semibold text-primary">Pricing</h1>
        <p className="text-sm text-muted">
          All plans include Desktop-Commander, Context7, DuckDuckGo, SequentialThinking, Filesystem,
          Review, and Memory servers.
        </p>
      </Container>
      <Container>
        <PricingTable />
      </Container>
      <PricingFaq />
    </div>
  );
}
