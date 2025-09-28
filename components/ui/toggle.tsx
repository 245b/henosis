"use client";

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> {
  label?: string;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, label, ...props }, ref) => (
    <label className="inline-flex items-center gap-3 text-sm text-muted">
      {label && <span>{label}</span>}
      <TogglePrimitive.Root
        ref={ref}
        className={cn(
          "border-ring/60 bg-surface/70 relative h-7 w-14 cursor-pointer rounded-full border transition",
          "data-[state=checked]:border-amber/60 data-[state=checked]:bg-amber/30",
          className,
        )}
        {...props}
      >
        <TogglePrimitive.Thumb className="pointer-events-none block size-5 translate-x-1 rounded-full bg-primary transition data-[state=checked]:translate-x-8 data-[state=checked]:bg-amber" />
      </TogglePrimitive.Root>
    </label>
  ),
);
Toggle.displayName = "Toggle";

export { Toggle };
