import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/sitemap.xml": ["./content/blog/**/*"],
    "/rss.xml": ["./content/blog/**/*"],
  },
};

export default nextConfig;
