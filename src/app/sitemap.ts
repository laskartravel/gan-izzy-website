import type { MetadataRoute } from "next";
import { galleries } from "@/data/galleries";
import { site } from "@/site.config";

const pages = ["", "/about", "/camp-experience", "/camp-experience/mini-gan-izzy", "/winter-camp", "/parents", "/parents/faq", "/photos", "/work-at-camp", "/scholarships", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...galleries.map((g) => `/photos/${g.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
