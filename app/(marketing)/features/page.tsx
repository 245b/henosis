import { Metadata } from "next";
import { Container } from "@/components/container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/icons";

const features = [
  {
    title: "Planner loop",
    description:
      "Plans are generated with lookahead heuristics and validated by Checker and Builder to keep tasks on rails.",
    detail:
      "Desktop-Commander enforces workspace rules while Planner stitches deterministic steps with fallback branches.",
    icon: Icons.workflow,
  },
  {
    title: "Trace artifacts",
    description:
      "Every run captures command outputs, file diffs, and metadata inside history.json for replay.",
    detail:
      "Artifacts stay under %USERPROFILE%\\Desktop\\AgenWS\\<project>\\artifacts with signed checksums.",
    icon: Icons.database,
  },
  {
    title: "Review gates",
    description:
      "Automated review ensures lint, tests, and human approvals before merging results.",
    detail: "Pino streams run logs while Review enforces success criteria before you commit.",
    icon: Icons.check,
  },
];

const diagrams = [
  {
    title: "Workspace topology",
    caption:
      "Agents operate inside per-project sandboxes with config.json as the single source of truth.",
    nodes: [
      "Desktop-Commander",
      "Context7",
      "DuckDuckGo",
      "SequentialThinking",
      "Filesystem",
      "Review",
      "Memory",
    ],
  },
  {
    title: "Execution timeline",
    caption:
      "Plans break down into reviewable phases with deterministic durations and log anchors.",
    nodes: ["Plan", "Research", "Build", "Review", "Ship"],
  },
];

export const metadata: Metadata = {
  title: "Features",
  description: "Inside Agen's deterministic planning stack.",
};

export default function FeaturesPage() {
  return (
    <div className="space-y-20 py-16">
      <Container className="space-y-8">
        <h1 className="text-4xl font-semibold text-primary">Deep dive</h1>
        <p className="max-w-2xl text-sm text-muted">
          Agen binds MCP servers into a reproducible pipeline that documents every decision.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="p-6">
                <CardHeader>
                  <Icon className="size-6 text-amber" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardDescription>{feature.description}</CardDescription>
                <CardContent>
                  <p>{feature.detail}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
      <Container className="space-y-12">
        {diagrams.map((diagram) => (
          <Card key={diagram.title} className="p-8">
            <CardHeader>
              <CardTitle>{diagram.title}</CardTitle>
              <CardDescription>{diagram.caption}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                {diagram.nodes.map((node) => (
                  <div
                    key={node}
                    className="border-ring/40 bg-surface/70 flex items-center justify-center rounded-2xl border p-4 text-sm text-muted"
                  >
                    {node}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </Container>
    </div>
  );
}
