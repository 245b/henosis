import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-4xl font-semibold text-text-primary">Page not found</h1>
      <p className="max-w-lg text-sm text-text-dim">
        The requested route does not exist. Return to the overview to continue exploring
        Agen.
      </p>
      <Button asChild>
        <Link href="/">Back to overview</Link>
      </Button>
    </Container>
  );
}
