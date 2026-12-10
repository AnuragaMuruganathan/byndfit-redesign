import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Serve the pre-compressed WebP files in /public/img as-is, so the site never
  // uses the Vercel Image Optimization quota. Responsive sizes are generated
  // locally by scripts/optimize-images.mjs and picked with srcset.
  images: {
    unoptimized: true,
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
