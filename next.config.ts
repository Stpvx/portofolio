import type { NextConfig } from "next";

/**
 * The WordPress plugin build exports the site as fully static files and drops
 * them into the plugin's `app/` folder. `assetPrefix: "./"` keeps every
 * `/_next/` reference relative, so the site works no matter which directory
 * WordPress is installed in or where the plugin lives.
 *
 * `npm run dev` and a normal `npm run build` keep using cache components.
 */
const isWordPressExport = process.env.STPVX_WP_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isWordPressExport
    ? {
        output: "export" as const,
        assetPrefix: "./",
        // Static hosting has no Next.js image optimizer.
        images: { unoptimized: true },
        // Not supported together with `output: "export"`.
        cacheComponents: false,
        partialPrefetching: false,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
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
