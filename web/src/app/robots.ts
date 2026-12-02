import type { MetadataRoute } from "next";
import { isSearchIndexingAllowed, shouldDisallowCrawlerAccess } from "@/config/indexing";

import { resolveSiteUrl } from "@/config/site-url";

const siteUrl = resolveSiteUrl().origin;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: isSearchIndexingAllowed() ? "/" : shouldDisallowCrawlerAccess() ? undefined : "/",
      disallow: shouldDisallowCrawlerAccess() ? "/" : undefined,
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
