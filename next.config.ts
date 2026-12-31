import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
  env: {
    // Year of the copyright notice, set at build time so the server and client renders match
    BUILD_YEAR: String(new Date().getFullYear())
  },
  experimental: {
    // The root layout is under the route segments (for <html lang>): URLs matching no route use app/global-not-found.tsx
    globalNotFound: true
  }
};

export default nextConfig;
