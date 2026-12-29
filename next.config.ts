import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
  experimental: {
    // The root layout is under the route segments (for <html lang>): URLs matching no route use app/global-not-found.tsx
    globalNotFound: true
  }
};

export default nextConfig;
