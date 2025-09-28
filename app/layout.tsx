import type { Metadata, Viewport } from "next";
import { DefaultSeo } from "next-seo";
import "./globals.css";
import { defaultSEO } from "@/config/seo";
import { AnalyticsStub } from "@/lib/analytics";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Henosis",
  description: "Agen — local-first terminal agent that plans, researches, and builds.",
  keywords: ["Agen", "Henosis", "terminal agent", "MCP", "automation"],
  themeColor: "#0B0F1A",
};

export const viewport: Viewport = {
  themeColor: "#0B0F1A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <DefaultSeo {...defaultSEO} />
      </head>
      <body className="bg-background text-primary">
        <SkipToContent />
        {children}
        <AnalyticsStub />
        <Toaster />
      </body>
    </html>
  );
}
