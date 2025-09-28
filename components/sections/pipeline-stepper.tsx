"use client";

import { useEffect, useRef, useState } from "react";
import { PIPELINE_STEPS } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";

export function PipelineStepper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(index);
          }
        }
      },
      { root: container, threshold: 0.6 }
    );

    const steps = container.querySelectorAll("[data-index]");
    steps.forEach((step) => observer.observe(step));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-10 md:grid-cols-[280px,1fr]">
      <div className="space-y-4">
        {PIPELINE_STEPS.map((step, index) => (
          <button
            key={step.name}
            type="button"
            className={cn(
              "w-full rounded-2xl border px-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              activeIndex === index
                ? "border-ember/70 bg-ember/10 text-text-primary"
                : "border-ring/60 bg-surface/60 text-text-dim hover:text-text-primary"
            )}
            onClick={() => setActiveIndex(index)}
          >
            <p className="text-sm font-semibold">{step.name}</p>
            <p className="mt-1 text-xs text-text-dim">{step.description}</p>
          </button>
        ))}
      </div>
      <div
        ref={containerRef}
        className="max-h-[420px] space-y-6 overflow-y-auto rounded-3xl border border-ring/60 bg-surface/60 p-6"
      >
        {PIPELINE_STEPS.map((step, index) => (
          <div
            key={step.name}
            data-index={index}
            className={cn(
              "rounded-2xl border border-transparent p-5 transition-colors",
              activeIndex === index && "border-ember/80 bg-ember/10"
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">{step.name}</h3>
              <code className="rounded-full border border-ember/50 bg-ember/10 px-3 py-1 text-xs text-ember">
                {step.code}
              </code>
            </div>
            <p className="mt-3 text-sm text-text-dim">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
