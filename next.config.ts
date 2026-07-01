import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.lulus.com",
      },
      {
        protocol: "https",
        hostname: "images.urbndata.com",
      },
      {
        protocol: "https",
        hostname: "di2ponv0v5otw.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "cdn-1.azazie.com",
      },
      {
        protocol: "https",
        hostname: "images.quince.com",
      },
      {
        protocol: "https",
        hostname: "image.josbank.com",
      },
      {
        protocol: "https",
        hostname: "parkavenuegents.com",
      },
    ],
  },
};

export default nextConfig;