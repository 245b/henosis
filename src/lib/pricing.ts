export type PricingPlan = {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  features: string[];
  cta: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    priceMonthly: 0,
    priceAnnual: 0,
    description: "Single-seat experimentation with non-persistent memory.",
    features: ["1 active project", "Local MCP servers", "Community support"],
    cta: "Join waitlist",
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: 39,
    priceAnnual: 390,
    description: "Expanded tooling surface and longer retention windows.",
    features: ["Unlimited projects", "Custom plan templates", "Priority updates"],
    cta: "Request invite",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceMonthly: 129,
    priceAnnual: 1290,
    description: "Managed releases, on-prem bridges, and compliance reviews.",
    features: ["Dedicated success engineer", "Air-gapped distribution", "Audit trails"],
    cta: "Talk to us",
  },
];
