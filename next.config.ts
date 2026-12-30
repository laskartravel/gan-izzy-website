import type { NextConfig } from "next";
import { redirects } from "./src/data/redirects";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return redirects;
  },
  // Search engines list the site only on its real address (www.ganizzy.info). On the test addresses
  // (*.vercel.app, previews included) every page answers "don't list this" (Dec 30, 2026).
  async headers() {
    return [{ source: "/:path*", has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
