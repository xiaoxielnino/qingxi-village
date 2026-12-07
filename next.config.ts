import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/qingxi-village",
  assetPrefix: "/qingxi-village",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
