import type { Locale } from "@/lib/LocaleProvider";

export function localizedHref(locale: Locale, href: string): string {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/#")) return `/${locale}${href.slice(1)}`;
  if (/^\/(en|pl)(?=\/|#|$)/.test(href)) return `/${locale}${href.slice(3)}`;
  return `/${locale}${href}`;
}
