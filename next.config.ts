import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  basePath: isGithubActions ? "/abdullah" : "",
  assetPrefix: isGithubActions ? "/abdullah/" : undefined,
  trailingSlash: true,
};

export default nextConfig;
