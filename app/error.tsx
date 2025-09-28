"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col justify-center py-16">
      <Container className="space-y-6 text-center">
        <p className="text-xs uppercase tracking-widest text-muted">500</p>
        <h1 className="text-4xl font-semibold text-primary">Pipeline interruption</h1>
        <p className="text-sm text-muted">
          An unexpected error occurred. Reset the boundary to retry.
        </p>
        <div className="flex justify-center gap-3">
          <Button onClick={reset}>Retry</Button>
          <Button asChild variant="secondary">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
