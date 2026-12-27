import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "**.run.app",
    "**.googlers.com",
    "**.google.com",
    "localhost",
    "127.0.0.1",
  ],
  images: {
    unoptimized: true,
  },
  transpilePackages: ["shadergradient", "three"],
};

export default nextConfig;
