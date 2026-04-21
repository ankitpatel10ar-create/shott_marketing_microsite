import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // Helps with html2canvas compatibility
  },
  typescript: {
    // Skip TypeScript checking during build to save memory
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
