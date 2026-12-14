import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS/JS into ./out
  output: "export",
  trailingSlash: true,
  // Two root layouts (app/(uz) and app/[lang]) need one shared 404 page.
  experimental: { globalNotFound: true },
  images: {
    // Photos are pre-sized by scripts/optimize-images.mjs; the loader only
    // picks the right file, there is no image server.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 640, 800, 1080, 1200, 1600, 1800],
    imageSizes: [240, 360],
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
