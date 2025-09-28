import { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Henosis privacy policy.",
};

export default function PrivacyPage() {
  return (
    <div className="py-16">
      <Container className="space-y-6">
        <h1 className="text-4xl font-semibold text-primary">Privacy policy</h1>
        <p className="text-sm text-muted">
          Agen operates locally. We do not collect usage metrics unless you enable analytics via
          `NEXT_PUBLIC_ENABLE_ANALYTICS`. When enabled, only aggregate event counts leave your
          machine.
        </p>
        <p className="text-sm text-muted">
          Configuration files, plans, and history remain on your Desktop. We never transmit artifact
          contents to Henosis servers.
        </p>
        <p className="text-sm text-muted">Contact privacy@henosis.example.com for data requests.</p>
      </Container>
    </div>
  );
}
