import type { Metadata } from "next";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";
import { SEOProvider } from "@/components/layout/seo-provider";

export const metadata: Metadata = {
  title: "Henosis",
  description: "Agen — local-first terminal agent that plans, researches, and builds.",
  metadataBase: new URL("https://henosis.example.com"),
  openGraph: {
    title: "Henosis",
    description: "Agen — local-first terminal agent that plans, researches, and builds.",
    url: "https://henosis.example.com",
    images: [{ url: "/og/index.png", width: 1200, height: 630, alt: "Henosis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Henosis",
    description: "Agen — local-first terminal agent that plans, researches, and builds.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-text-primary">
        <SEOProvider />
        <SkipToContent />
        <SiteHeader />
        <main id="main" className="bg-background">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
