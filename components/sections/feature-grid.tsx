import { FEATURE_BULLETS } from "@/src/lib/constants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sparkle, ShieldCheck, Workflow, FileCog } from "lucide-react";

const icons = [Sparkle, Workflow, ShieldCheck, FileCog];

export function FeatureGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {FEATURE_BULLETS.map((bullet, index) => {
        const Icon = icons[index % icons.length];
        return (
          <Card
            key={bullet}
            className="transition-transform duration-300 hover:-translate-y-1"
          >
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ember/10">
                <Icon className="h-6 w-6 text-ember" />
              </div>
              <CardTitle>{bullet}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Agen tracks each artifact and exposes deterministic diffs with full log
                fidelity.
              </CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
