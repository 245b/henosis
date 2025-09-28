import { Container } from "@/components/layout/container";
import { PricingTable } from "@/components/sections/pricing-table";

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <div className="space-y-16">
      <Container className="pt-16">
        <h1 className="text-4xl font-semibold text-text-primary">Pricing</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Plans scale with your automation surface. All editions keep execution local and
          deterministic.
        </p>
      </Container>
      <Container>
        <PricingTable />
      </Container>
    </div>
  );
}
