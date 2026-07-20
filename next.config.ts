import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'e66wnu63.us-west.insforge.app',
      },
    ],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
