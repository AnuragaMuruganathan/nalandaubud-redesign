import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-sized WebP files in /public/img (see lib/images.json).
  // Skip the Vercel Image Optimization service so no optimisation quota is used.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
