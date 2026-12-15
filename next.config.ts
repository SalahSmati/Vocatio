import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Playwright dev server run next to a regular `npm run dev` (see playwright.config.ts).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Playwright uses http://127.0.0.1:3100; allow its HMR connection in dev.
  allowedDevOrigins: ["127.0.0.1"],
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
};

export default nextConfig;
