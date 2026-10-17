import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },

  allowedDevOrigins: [
    "http://localhost:5500",
    "http://localhost:3000",
    "https://app.metacalc.in"
  ],
};

export default nextConfig;
