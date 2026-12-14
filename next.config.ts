import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kept from the original project. Run `npm run typecheck` to see type errors,
  // then delete this line so `next build` fails on them too.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
