import { cn } from "@/src/lib/utils";

const colors = ["bg-ember/40", "bg-amber/40", "bg-teal/40", "bg-ember/30", "bg-amber/30"];

export function Avatar({ index }: { index: number }) {
  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-ring/60 text-xs font-semibold text-text-primary",
        colors[index % colors.length]
      )}
    >
      {String.fromCharCode(65 + index)}
    </div>
  );
}
