import type { Locale } from "@/lib/LocaleProvider";

export function localizedHref(locale: Locale, href: string): string {
  if (!href.startsWith("/")) return href;
  return href;
}
