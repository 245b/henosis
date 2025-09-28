import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "soft";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variant === "default" && "bg-ember/20 border-transparent text-amber",
        variant === "outline" && "border-amber/50 text-amber",
        variant === "soft" && "bg-surface/70 border-transparent text-muted",
        className,
      )}
      {...props}
    />
  );
}
