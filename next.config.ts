import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build can be hosted anywhere (output in /out).
  output: "export",
  images: {
    // Photos are pre-sized WebP files made by `npm run images`.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // The preview build uses fewer sizes to keep the shared copy small.
    deviceSizes: process.env.NEXT_PUBLIC_PREVIEW === "1" ? [960, 2000] : [640, 960, 1440, 2000],
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
