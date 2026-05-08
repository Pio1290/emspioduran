import type { NextConfig } from "next";

const isExport = process.env.NEXT_BUILD_MODE === "export";

const nextConfig: NextConfig = {
  // Use "export" for Capacitor APK builds, "standalone" for server deployment
  output: isExport ? "export" : "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  turbopack: {},
  allowedDevOrigins: [
    "http://21.0.9.62:81",
    "http://localhost:81",
    "http://21.0.9.62:3000",
    "http://c-69fba1af-1445a456-b881a0f34300:3000",
    "http://c-69fba1af-1445a456-b881a0f34300:81",
  ],
  // For static export, we need to handle images differently
  images: isExport ? {
    unoptimized: true,
  } : undefined,
};

export default nextConfig;
