import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-full border border-ring/70 px-3 py-1 text-xs font-medium transition-colors data-[state=on]:border-ember data-[state=on]:text-ember",
  {
    variants: {
      size: {
        default: "h-9",
        sm: "h-8 text-[11px]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface ToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof toggleVariants> {}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, size, ...props }, ref) => (
    <button ref={ref} className={cn(toggleVariants({ size }), className)} {...props} />
  )
);
Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };
