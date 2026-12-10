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
  // Le build prod (webpack) passe par PostCSS (@tailwindcss/postcss).
  turbopack: {
    root: rootDir,
  },
};

export default nextConfig;