"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RELEASE_DATE } from "@/src/lib/constants";

const target = new Date(RELEASE_DATE).getTime();

function getRemaining() {
  const now = Date.now();
  const diff = Math.max(target - now, 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function CTABanner() {
  const [time, setTime] = useState(getRemaining());

  useEffect(() => {
    const frame = () => {
      setTime(getRemaining());
      if (target > Date.now()) {
        requestAnimationFrame(frame);
      }
    };
    const id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="supports-backdrop:bg-surface/80 flex flex-col gap-6 rounded-3xl border border-ember/50 bg-ember/10 px-6 py-8 text-center shadow-glass backdrop-blur-glass md:flex-row md:items-center md:justify-between md:text-left">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-ember">Countdown</p>
        <h3 className="mt-3 text-2xl font-semibold text-text-primary">
          Preview access goes live soon
        </h3>
        <p className="mt-2 text-sm text-text-dim">
          Secure a seat in the initial cohort and receive reproducible plan templates and
          workspace setup guides.
        </p>
      </div>
      <div className="flex flex-col items-center gap-4 md:flex-row">
        <div className="flex items-center gap-4 text-text-primary">
          {[
            { label: "Days", value: time.days },
            { label: "Hours", value: time.hours },
            { label: "Minutes", value: time.minutes },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-ember/40 bg-background/80 px-4 py-3"
            >
              <p className="text-2xl font-semibold">
                {unit.value.toString().padStart(2, "0")}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-text-dim">
                {unit.label}
              </p>
            </div>
          ))}
        </div>
        <Button asChild>
          <Link href="/download">Join the preview</Link>
        </Button>
      </div>
    </div>
  );
}
