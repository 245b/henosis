"use client";

import { DefaultSeo } from "next-seo";
import { defaultSEO } from "@/src/lib/seo";

export function SEOProvider() {
  return <DefaultSeo {...defaultSEO} />;
}
