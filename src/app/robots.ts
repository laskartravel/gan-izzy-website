import type { MetadataRoute } from "next";
import { site } from "@/site.config";

// Search engines may list the site only once it is on its real address (www.ganizzy.info):
// set ALLOW_INDEXING=1 in Vercel then. Until then (test address, previews) they are asked not to.
export default function robots(): MetadataRoute.Robots {
  return process.env.ALLOW_INDEXING === "1"
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
