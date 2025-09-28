"use client";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCountdown } from "@/hooks/use-countdown";
import { RELEASE_DATE } from "@/lib/constants";

export function CtaBanner() {
  const countdown = useCountdown(new Date(RELEASE_DATE));

  return (
    <section>
      <Container>
        <div className="border-ring/40 bg-surface/70 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 shadow-card md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber">Public preview countdown</p>
            <h3 className="mt-2 text-2xl font-semibold text-primary">
              {countdown.days}d {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
            </h3>
            <p className="mt-2 text-sm text-muted">
              Lock in early access credentials and receive launch artifacts.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/pricing">Join the waitlist</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
