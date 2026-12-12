import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Pure Frontend Static Export Configuration - No backend or server required */
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    qualities: [75, 95, 100],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
