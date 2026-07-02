import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Set by CI so the site works under a subpath (e.g. /team-trident-mock on GitHub Pages)
  basePath: process.env.NEXT_BASE_PATH || undefined,
};

export default nextConfig;
