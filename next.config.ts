import type { NextConfig } from "next";
import { redirects } from "./src/data/redirects";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
