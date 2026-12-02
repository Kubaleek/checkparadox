import type { MetadataRoute } from "next";

import { resolveSiteUrl } from "@/config/site-url";

const siteUrl = resolveSiteUrl().origin;

export default function sitemap(): MetadataRoute.Sitemap {
  return (["en", "pl"] as const).map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 1,
  }));
}
