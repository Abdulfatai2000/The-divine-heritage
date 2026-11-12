import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Remote image domains will be added when CDN/Object Storage provider is confirmed
    ],
  },
};

export default nextConfig;
