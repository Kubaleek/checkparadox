"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { COOKIE_MAX_AGE, LOCALE_COOKIE, isLocale } from "@/lib/locale";
import { LOCALE_TEXT } from "@/config/locale-metadata";

export type Locale = "en" | "pl";

type LocaleContextValue = Readonly<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
}>;

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  initialLocale = "en",
}: Readonly<{ children: ReactNode; initialLocale?: Locale }>) {
  const pathname = usePathname();
  const router = useRouter();
  const pathLocale = pathname.split("/")[1];
  const locale = isLocale(pathLocale) ? pathLocale : initialLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = LOCALE_TEXT[locale].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", LOCALE_TEXT[locale].description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", LOCALE_TEXT[locale].title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", LOCALE_TEXT[locale].description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", LOCALE_TEXT[locale].openGraphLocale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", LOCALE_TEXT[locale].title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", LOCALE_TEXT[locale].description);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    if (nextLocale === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${
      window.location.protocol === "https:" ? "; Secure" : ""
    }`;
    const segments = pathname.split("/");
    if (isLocale(segments[1])) segments[1] = nextLocale;
    else segments.splice(1, 0, nextLocale);
    router.push(`${segments.join("/")}${window.location.search}`, { scroll: false });
  }, [locale, pathname, router]);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (context === null) throw new Error("useLocale must be used within LocaleProvider.");
  return context;
}
