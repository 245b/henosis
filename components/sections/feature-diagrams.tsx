import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const diagrams = [
  {
    title: "Planner",
    description:
      "Structured YAML plans dispatch tasks to MCP servers with dependency constraints.",
    nodes: ["Plan", "Schedule", "Execute"],
  },
  {
    title: "Checker",
    description:
      "Review hooks inspect artifacts, run tests, and annotate diff summaries before merge.",
    nodes: ["Artifacts", "Tests", "Reports"],
  },
  {
    title: "Builder",
    description:
      "Filesystem mutations apply through deterministic patch operations with rollback safety.",
    nodes: ["Workspace", "Patch", "Commit"],
  },
];

export function FeatureDiagrams() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {diagrams.map((diagram) => (
        <Card key={diagram.title}>
          <CardHeader>
            <CardTitle>{diagram.title}</CardTitle>
            <CardDescription>{diagram.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between gap-3 rounded-2xl border border-ring/60 bg-background/70 px-4 py-6 text-center text-xs uppercase tracking-[0.3em] text-text-dim">
              {diagram.nodes.map((node) => (
                <div key={node} className="flex-1">
                  <div className="mx-auto h-12 w-12 rounded-full border border-ember/40 bg-ember/10 text-text-primary">
                    <div className="flex h-full items-center justify-center text-sm font-semibold text-text-primary">
                      {node.charAt(0)}
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-text-dim">{node}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
