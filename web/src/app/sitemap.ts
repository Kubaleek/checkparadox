import type { MetadataRoute } from "next";

import { resolveSiteUrl } from "@/config/site-url";

const siteUrl = resolveSiteUrl().origin;

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/og-image-en.svg", "/og-image-pl.png"].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.5,
  }));
}
