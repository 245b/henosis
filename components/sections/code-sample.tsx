import { Container } from "@/components/container";
import { Card } from "@/components/ui/card";

const snippet = `import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const result = spawnSync("agen", ["run", "--plan", "plans/sample.yaml"], {
  cwd: process.env.USERPROFILE + "\\\\Desktop\\AgenWS\\demo",
  stdio: "pipe",
  encoding: "utf-8",
});

if (result.status !== 0) {
  throw new Error(result.stderr);
}

const artifact = readFileSync("artifacts/build/report.json", "utf-8");
console.log(JSON.parse(artifact).summary);
`;

export function CodeSample() {
  return (
    <section>
      <Container>
        <Card className="p-0">
          <pre className="bg-surface/80 overflow-x-auto rounded-2xl p-6 text-sm text-muted">
            <code>{snippet}</code>
          </pre>
        </Card>
      </Container>
    </section>
  );
}
