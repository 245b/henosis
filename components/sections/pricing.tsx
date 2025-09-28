"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    features: ["Single workspace", "Manual plan execution", "Local-only MCP servers"],
  },
  {
    name: "Pro",
    monthly: 49,
    annual: 39,
    features: ["Automated plan scheduler", "SequentialThinking audits", "History retention"],
  },
  {
    name: "Enterprise",
    monthly: 129,
    annual: 109,
    features: ["SAML + SCIM", "Dedicated MCP registry", "Compliance attestation"],
  },
];

export function PricingTable() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 text-sm text-muted">
        <Toggle
          checked={billing === "annual"}
          onCheckedChange={(checked) => setBilling(checked ? "annual" : "monthly")}
          label="Annual pricing"
        />
        <span className="bg-amber/20 rounded-full px-3 py-1 text-xs text-amber">2 months free</span>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn("flex flex-col", plan.name === "Pro" && "border-amber/60 bg-amber/10")}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                {billing === "monthly"
                  ? `USD $${plan.monthly}/mo`
                  : `USD $${plan.annual}/mo billed annually`}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between">
              <ul className="space-y-2 text-sm text-muted">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Button className="mt-6" variant={plan.name === "Pro" ? "primary" : "secondary"}>
                Contact sales
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
