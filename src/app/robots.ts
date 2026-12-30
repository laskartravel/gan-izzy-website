import type { MetadataRoute } from "next";
import { site } from "@/site.config";

// Search engines may list the site; on the test addresses (*.vercel.app) every page also says
// "don't list this" (see next.config.ts), so only www.ganizzy.info is listed once it moves here.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
