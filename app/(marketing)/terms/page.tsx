import { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Terms",
  description: "Henosis terms of service.",
};

export default function TermsPage() {
  return (
    <div className="py-16">
      <Container className="space-y-6">
        <h1 className="text-4xl font-semibold text-primary">Terms of service</h1>
        <p className="text-sm text-muted">
          By running Agent.exe you accept responsibility for actions executed inside your workspace.
          Henosis provides the CLI as-is without warranty.
        </p>
        <p className="text-sm text-muted">
          Enterprise contracts include uptime and support obligations negotiated separately.
        </p>
        <p className="text-sm text-muted">Contact legal@henosis.example.com with questions.</p>
      </Container>
    </div>
  );
}
