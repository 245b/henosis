import { createRequire } from "module";
import createMDX from "@next/mdx";

const require = createRequire(import.meta.url);

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [require("remark-gfm")],
    rehypePlugins: [require("rehype-slug"), require("rehype-autolink-headings")]
  }
});

const config = {
  experimental: {
    turbo: {
      rules: {
        "*.mdx": {
          loaders: ["@mdx-js/loader"],
          as: "app/metadata"
        }
      }
    }
  },
  pageExtensions: ["tsx", "ts", "md", "mdx"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: []
  }
};

export default withMDX(config);
