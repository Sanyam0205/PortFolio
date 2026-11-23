import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // `next dev` otherwise regenerates AGENTS.md, which the owner removed on purpose.
  agentRules: false,
};

export default nextConfig;
