import { cn } from "@/lib/utils";

export function Prose({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "prose prose-invert max-w-none text-muted prose-headings:text-primary prose-a:text-amber prose-strong:text-primary",
        "prose-code:rounded prose-code:bg-surface prose-code:px-2 prose-code:py-1",
        "prose-pre:bg-surface/80",
        className,
      )}
      {...props}
    />
  );
}
