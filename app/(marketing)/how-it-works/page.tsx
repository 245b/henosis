import { Metadata } from "next";
import { PipelineStepper } from "@/components/sections/pipeline-stepper";
import { Container } from "@/components/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const notes = [
  {
    title: "Deterministic execution",
    content:
      "Each step logs plan state, input, and output to history.json with monotonic timestamps.",
  },
  {
    title: "Focus time enforcement",
    content:
      "SequentialThinking enforces a strict 30-minute reasoning gate with requestAnimationFrame fallback for reduced-motion users.",
  },
  {
    title: "Review-first workflow",
    content:
      "Review stage blocks until diffs pass tests and manual approvals, ensuring compliance.",
  },
];

export const metadata: Metadata = {
  title: "How Agen works",
  description: "Fixed MCP pipeline orchestrated for desktop automation.",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-20 py-16">
      <Container className="space-y-10">
        <h1 className="text-4xl font-semibold text-primary">Pipeline in focus</h1>
        <p className="max-w-2xl text-sm text-muted">
          Agen orchestrates Desktop-Commander, Context7, DuckDuckGo, SequentialThinking, Filesystem,
          Review, and Memory with deterministic restarts and log retention.
        </p>
      </Container>
      <PipelineStepper />
      <Container className="grid gap-6 md:grid-cols-3">
        {notes.map((note) => (
          <Card key={note.title} className="p-6">
            <CardHeader>
              <CardTitle>{note.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">{note.content}</p>
            </CardContent>
          </Card>
        ))}
      </Container>
    </div>
  );
}
