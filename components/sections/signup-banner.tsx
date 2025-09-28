import { Container } from "@/components/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function SignupBanner() {
  return (
    <section>
      <Container>
        <Card className="border-amber/40 bg-amber/10 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 shadow-card md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-primary">Ready to run Agen locally?</h3>
            <p className="mt-2 text-sm text-muted">
              Bring your own MCP servers, wire configs as code, and ship reproducible plans.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/pricing">Join the waitlist</Link>
          </Button>
        </Card>
      </Container>
    </section>
  );
}
