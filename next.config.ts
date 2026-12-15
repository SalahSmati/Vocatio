import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Playwright dev server run next to a regular `npm run dev` (see playwright.config.ts).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Playwright uses http://127.0.0.1:3100; allow its HMR connection in dev.
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  // Hide the idle Next.js "N" badge in dev; errors still show when they occur.
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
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
