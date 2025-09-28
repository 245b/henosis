"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { marketingRoutes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-ring/40 bg-background/80 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="bg-ember/20 inline-flex size-9 items-center justify-center rounded-full text-amber">
              A
            </span>
            Henosis · Agen
          </Link>
          <nav
            className="hidden items-center gap-6 text-sm text-muted md:flex"
            aria-label="Primary"
          >
            {marketingRoutes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber",
                  pathname === item.href && "text-primary",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="secondary" asChild>
            <Link href="/download">Download preview</Link>
          </Button>
          <Button asChild>
            <Link href="/pricing">Join waitlist</Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger className="border-ring/50 inline-flex items-center justify-center rounded-full border p-2 text-muted md:hidden">
            <Menu className="size-5" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent>
            <nav
              className="mt-10 flex flex-col gap-4 text-sm text-muted"
              aria-label="Primary mobile"
            >
              {marketingRoutes.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2",
                    pathname === item.href && "bg-surface text-primary",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 space-y-3">
              <Button variant="secondary" asChild className="w-full">
                <Link href="/download">Download preview</Link>
              </Button>
              <Button asChild className="w-full">
                <Link href="/pricing">Join waitlist</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
