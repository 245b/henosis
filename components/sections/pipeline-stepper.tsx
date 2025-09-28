"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PIPELINE_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PipelineStepper() {
  const [active, setActive] = useState<string>(PIPELINE_STEPS[0].id);
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-step") ?? PIPELINE_STEPS[0].id);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    const elements = Object.values(refs.current).filter(Boolean) as HTMLDivElement[];
    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 md:flex-row md:px-8 lg:px-12">
        <div className="md:w-80">
          <h2 className="text-3xl font-semibold text-primary">Fixed pipeline</h2>
          <p className="mt-4 text-sm text-muted">
            Desktop-Commander → Context7 → DuckDuckGo → SequentialThinking (30 min) → Filesystem →
            Review → Memory.
          </p>
          <div className="mt-8 space-y-3">
            {PIPELINE_STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() =>
                  refs.current[step.id]?.scrollIntoView({ behavior: "smooth", block: "center" })
                }
                className={cn(
                  "border-ring/40 w-full rounded-2xl border px-4 py-3 text-left text-sm transition",
                  active === step.id
                    ? "border-amber/60 bg-surface/80 text-primary"
                    : "text-muted hover:text-primary",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{step.title}</span>
                  <code className="bg-surface/60 rounded-full px-3 py-1 text-xs text-amber">
                    {step.command}
                  </code>
                </div>
                <p className="mt-2 text-xs text-muted">{step.description}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-10">
          {PIPELINE_STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              data-step={step.id}
              ref={(node) => {
                refs.current[step.id] = node;
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-ring/40 bg-surface/70 rounded-2xl border p-6 shadow-card"
            >
              <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
              <div className="bg-surface/60 mt-4 inline-flex rounded-full px-3 py-1 text-xs text-amber">
                {step.command}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
