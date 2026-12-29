import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Keep these two lists the same as `widths` in scripts/resize-images.mjs.
    deviceSizes: [640, 828, 1080, 1600],
    imageSizes: [96, 176, 320],
  },
};

export default nextConfig;