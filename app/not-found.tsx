import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-center py-16">
      <Container className="space-y-6 text-center">
        <p className="text-xs uppercase tracking-widest text-muted">404</p>
        <h1 className="text-4xl font-semibold text-primary">This route is offline</h1>
        <p className="text-sm text-muted">
          The requested page does not exist. Return to the release overview.
        </p>
        <div className="flex justify-center">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
