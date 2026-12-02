import type { ReactNode } from "react";
import { SITE_METADATA, SITE_VIEWPORT } from "@/config/site-metadata";
import { Analytics } from "@vercel/analytics/next";
import { ScrollEntry } from "@/ui/atoms/scroll-entry";

import "../styles/globals.css";

export const metadata = SITE_METADATA;
export const viewport = SITE_VIEWPORT;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col bg-background text-foreground antialiased">
        <ScrollEntry />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
