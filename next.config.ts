import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      'img.clerk.com',
      'images.remotePatterns'
    ]
  },
  experimental: {
    
  }
};

export default nextConfig;
