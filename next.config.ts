import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
