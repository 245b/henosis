import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/hero";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
    h1: ({ children, ...rest }: any) => <h1 {...rest}>{children}</h1>,
    p: ({ children, ...rest }: any) => <p {...rest}>{children}</p>,
  },
}));

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("@/components/sections/release-banner", () => ({
  ReleaseBanner: () => <div>Release</div>,
}));

vi.mock("@/components/sections/gradient-text", () => ({
  GradientText: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({ children }: { children: React.ReactNode }) => <button>{children}</button>,
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Hero", () => {
  it("renders headline", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", {
        name: /Agen — local-first terminal agent/i,
      })
    ).toBeInTheDocument();
  });
});
