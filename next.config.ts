import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  transpilePackages: ["@noirly-dev/split-core", "@noirly-dev/ui"],
};

export default nextConfig;
