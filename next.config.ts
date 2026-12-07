import type { NextConfig } from "next";

const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";

const nextConfig: NextConfig = {
  // Static export only for GitHub Pages (API routes are excluded automatically)
  ...(isGitHubPages && { output: "export" }),
  
  // basePath only needed for GitHub Pages (repo name as subpath)
  ...(isGitHubPages && { basePath: "/qingxi-village" }),
  ...(isGitHubPages && { assetPrefix: "/qingxi-village" }),
  
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
