import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export default function robots(): MetadataRoute.Robots {
  // Preview copies (not the real address) ask search engines not to list them.
  const isLive = process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";
  return isLive
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
