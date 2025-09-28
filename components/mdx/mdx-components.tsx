import Link from "next/link";
import Image from "next/image";
import { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import { cn } from "@/src/lib/utils";

export const mdxComponents: MDXComponents = {
  a: (props) => (
    <Link
      {...props}
      href={(props?.href as string) ?? "#"}
      className={cn(
        "font-medium text-ember underline decoration-ember/40 underline-offset-4 transition-colors hover:text-amber",
        props.className as string
      )}
    />
  ),
  img: (props) => (
    <Image
      {...(props as ComponentProps<typeof Image>)}
      className={cn("rounded-2xl border border-ring/60", props.className as string)}
      alt={props.alt ?? ""}
    />
  ),
  pre: (props) => (
    <pre
      {...props}
      className={cn(
        "mt-6 overflow-x-auto rounded-2xl border border-ring/60 bg-background/80 p-6 text-sm text-text-primary",
        props.className as string
      )}
    />
  ),
};
