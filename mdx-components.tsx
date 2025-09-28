import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/utils";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={cn("mt-8 scroll-m-20 text-4xl font-semibold tracking-tight", className)}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={cn(
          "mt-10 scroll-m-20 border-b border-ring pb-2 text-3xl font-semibold",
          className,
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3 className={cn("mt-8 scroll-m-20 text-2xl font-semibold", className)} {...props} />
    ),
    p: ({ className, ...props }) => (
      <p className={cn("mt-4 text-base text-muted", className)} {...props} />
    ),
    ul: ({ className, ...props }) => (
      <ul className={cn("ml-6 mt-4 list-disc space-y-2 text-muted", className)} {...props} />
    ),
    ol: ({ className, ...props }) => (
      <ol className={cn("ml-6 mt-4 list-decimal space-y-2 text-muted", className)} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn("border-amber/60 mt-6 border-l-2 pl-6 italic text-muted", className)}
        {...props}
      />
    ),
    code: ({ className, ...props }) => (
      <code
        className={cn("rounded bg-surface px-2 py-1 text-sm text-amber shadow-card", className)}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={cn(
          "border-ring/50 bg-surface/80 mt-6 overflow-x-auto rounded-2xl border p-6 shadow-card backdrop-blur",
          className,
        )}
        {...props}
      />
    ),
    table: ({ className, ...props }) => (
      <div className="border-ring/40 mt-6 overflow-hidden rounded-2xl border">
        <table
          className={cn("w-full min-w-[600px] border-collapse text-left", className)}
          {...props}
        />
      </div>
    ),
    th: ({ className, ...props }) => (
      <th
        className={cn("bg-surface/90 px-4 py-3 text-sm font-medium text-primary", className)}
        {...props}
      />
    ),
    td: ({ className, ...props }) => (
      <td
        className={cn("border-ring/40 border-t px-4 py-3 text-sm text-muted", className)}
        {...props}
      />
    ),
    ...components,
  };
}
