import type { NextConfig } from "next";

// GitHub Pages serves the site from a folder named after the repository.
const basePath = process.env.NODE_ENV === "production" ? "/my_portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
