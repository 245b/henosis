"use client";

import { useState } from "react";
import { pricingPlans } from "@/src/lib/pricing";
import { faqItems } from "@/src/lib/faq";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function PricingTable() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="space-y-16">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-2 rounded-full border border-ring/60 bg-surface/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-text-dim">
          Billing cadence
          <Toggle
            aria-pressed={billing === "annual"}
            onClick={() =>
              setBilling((prev) => (prev === "monthly" ? "annual" : "monthly"))
            }
          >
            {billing === "monthly" ? "Monthly" : "Annual"}
          </Toggle>
        </div>
        <p className="text-sm text-text-dim">
          Annual pricing includes two months free relative to monthly cadence.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => {
          const price = billing === "monthly" ? plan.priceMonthly : plan.priceAnnual / 12;
          return (
            <div
              key={plan.id}
              className="rounded-3xl border border-ring/60 bg-surface/70 p-6 shadow-glass"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
                <span className="text-xs uppercase tracking-[0.3em] text-text-dim">
                  {plan.description}
                </span>
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-semibold text-text-primary">${price}</span>
                <span className="text-xs uppercase text-text-dim">per seat</span>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-text-dim">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span
                      className="mt-1 h-1.5 w-1.5 rounded-full bg-ember"
                      aria-hidden
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={plan.id === "pro" ? "default" : "secondary"}
              >
                {plan.cta}
              </Button>
            </div>
          );
        })}
      </div>
      <div>
        <h3 className="text-xl font-semibold text-text-primary">FAQ</h3>
        <Accordion type="single" collapsible className="mt-6 divide-y divide-ring/40">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
