import { DefaultSeoProps } from "next-seo";

export const defaultSEO: DefaultSeoProps = {
  titleTemplate: "%s | Henosis",
  defaultTitle: "Henosis — Agen",
  description: "Agen — local-first terminal agent that plans, researches, and builds.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://henosis.example.com",
    siteName: "Henosis",
  },
  twitter: {
    handle: "@henosis",
    site: "@henosis",
    cardType: "summary_large_image",
  },
};
