import { Container } from "@/components/container";
import { Card } from "@/components/ui/card";

const quotes = [
  {
    name: "Ares Patel",
    role: "Lead Infra, Meridian Systems",
    quote:
      "Agen keeps our compliance review inline with reproducible traces. We finally ship deterministic diffs from air-gapped hosts.",
  },
  {
    name: "Nia Kuroda",
    role: "Principal Engineer, LatticeForge",
    quote:
      "Context7 summaries let us thread massive codebases without hallucinations. Desktop-Commander enforces workspace hygiene every run.",
  },
  {
    name: "Jonah Ramos",
    role: "Research Ops, VectorField Labs",
    quote:
      "The pipeline timer ensures disciplined reasoning cycles. Filesystem checkpoints pair perfectly with our internal auditors.",
  },
];

export function SocialProof() {
  return (
    <section>
      <Container className="grid gap-6 py-12 md:grid-cols-3">
        {quotes.map((quote) => (
          <Card key={quote.name} className="space-y-4 p-6">
            <p className="text-sm text-muted">{quote.quote}</p>
            <div>
              <p className="text-sm font-semibold text-primary">{quote.name}</p>
              <p className="text-xs text-muted">{quote.role}</p>
            </div>
          </Card>
        ))}
      </Container>
    </section>
  );
}
