"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useToastQueue } from "./use-toast";

export function ToastViewport() {
  const { toasts, remove } = useToastQueue();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => remove(toast.id), toast.duration ?? 5000),
    );
    return () => {
      for (const timer of timers) clearTimeout(timer);
    };
  }, [toasts, remove]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-6 z-[100] flex flex-col items-center gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "border-ring/40 bg-surface/95 pointer-events-auto w-full max-w-sm rounded-2xl border px-4 py-3 text-sm text-primary shadow-card backdrop-blur",
          )}
        >
          {toast.title && <p className="font-semibold text-primary">{toast.title}</p>}
          {toast.description && <p className="mt-1 text-muted">{toast.description}</p>}
        </div>
      ))}
    </div>
  );
}
