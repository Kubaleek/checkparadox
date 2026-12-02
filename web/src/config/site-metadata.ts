import type { Metadata, Viewport } from "next";
import { isSearchIndexingAllowed } from "@/config/indexing";
import { resolveSiteUrl } from "@/config/site-url";

const siteUrl = resolveSiteUrl();
const allowIndexing = isSearchIndexingAllowed();

export const SITE_METADATA: Metadata = {
  metadataBase: siteUrl,
  applicationName: "Paradox",
  title: { default: "Paradox", template: "%s" },
  robots: {
    index: allowIndexing,
    follow: true,
    googleBot: { index: allowIndexing, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const SITE_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F4EE",
};
