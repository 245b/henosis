import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CODE = `import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

execSync('agen run --plan plans/sample.yaml', { stdio: 'inherit' });

const artifact = readFileSync('artifacts/sample/report.md', 'utf8');
console.log(artifact);`;

export function CodeSample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Traceable execution</CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="overflow-x-auto rounded-2xl border border-ring/60 bg-background/80 p-6 text-xs text-text-primary">
          <code>{CODE}</code>
        </pre>
      </CardContent>
    </Card>
  );
}
