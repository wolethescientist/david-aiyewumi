import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1440, 1920],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
