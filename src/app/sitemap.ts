import type { MetadataRoute } from "next";
import { guidePages, servicePages } from "@/lib/brand";
import { siteUrl } from "@/lib/site";

/** Indexable page paths (no hash fragments — crawlers ignore those). */
const paths = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/sitemap",
  ...servicePages.map((p) => p.href),
  ...guidePages.map((p) => p.href),
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl().origin;
  const lastModified = new Date();

  return paths.map((path) => ({
    url: path === "/" ? `${origin}/` : `${origin}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/sitemap" ? 0.3 : 0.7,
  }));
}
