import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 blocks dev-resource requests from any host other than localhost.
  // The local Supabase stack lives on 127.0.0.1, so sign-in is also tested
  // from there — allow it (dev only; no effect on production builds).
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // The dev-only Next.js badge defaults to bottom-left, where it would cover
  // the sidebar's theme toggle and sign-out button.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
