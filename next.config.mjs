import createMDX from "@next/mdx";
import remarkSlug from "remark-slug";
import remarkAutolinkHeadings from "remark-autolink-headings";

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkSlug, remarkAutolinkHeadings],
  },
});

const nextConfig = withMDX({
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  experimental: {
    instrumentationHook: true,
    turbo: {
      loaders: {
        ".mdx": ["@next/mdx"],
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  reactStrictMode: true,
  transpilePackages: ["lucide-react"],
});

export default nextConfig;
