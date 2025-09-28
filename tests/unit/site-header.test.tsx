import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SiteHeader } from "@/components/layout/site-header";
import { vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("@/components/ui/sheet", () => ({
  Sheet: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SheetTrigger: ({ children }: { children: ReactNode }) => <button>{children}</button>,
  SheetContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SheetClose: () => null,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({ children }: { children: ReactNode }) => <button>{children}</button>,
}));

vi.mock("lucide-react", () => ({
  Menu: () => <span>menu</span>,
}));

vi.mock("@/lib/routes", () => ({
  marketingRoutes: [
    { href: "/", label: "Home" },
    { href: "/features", label: "Features" },
  ],
}));

describe("SiteHeader", () => {
  it("renders navigation links", () => {
    render(<SiteHeader />);
    expect(screen.getByText("Henosis · Agen")).toBeInTheDocument();
    expect(screen.getAllByText("Features")).not.toHaveLength(0);
  });
});
