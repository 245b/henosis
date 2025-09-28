import type { DefaultSeoProps } from "next-seo";

export const defaultSEO: DefaultSeoProps = {
  titleTemplate: "%s | Henosis",
  defaultTitle: "Henosis",
  description: "Agen — local-first terminal agent that plans, researches, and builds.",
  openGraph: {
    type: "website",
    url: "https://henosis.example.com",
    siteName: "Henosis",
    images: [
      {
        url: "/og/index.png",
        width: 1200,
        height: 630,
        alt: "Henosis",
      },
    ],
  },
  twitter: {
    cardType: "summary_large_image",
  },
};
