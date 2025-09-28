import { cn } from "@/src/lib/utils";

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "prose prose-invert prose-headings:text-text-primary prose-p:text-text-dim prose-code:bg-surface prose-code:px-2 prose-code:py-1 prose-code:rounded-lg prose-code:text-ember",
        className
      )}
    >
      {children}
    </div>
  );
}
