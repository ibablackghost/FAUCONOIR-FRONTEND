import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    MALI_DEPOSIT_PHONE: process.env.MALI_DEPOSIT_PHONE ?? "",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "optimal-skyblue-wolf-99.hostingersite.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  // Dev local (Turbopack) — le build prod Hostinger utilise --webpack
  turbopack: {
    root: rootDir,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;