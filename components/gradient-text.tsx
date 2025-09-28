import { cn } from "@/lib/utils";

interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function GradientText({ className, ...props }: GradientTextProps) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r from-ember via-amber to-teal bg-clip-text text-transparent",
        className,
      )}
      {...props}
    />
  );
}
