"use client";

import { LanguageSwitcher } from "@/ui/atoms";
import type { Locale } from "@/lib/LocaleProvider";
import { useLocale } from "@/lib/LocaleProvider";
import { useSyncExternalStore } from "react";

type FooterControlCopy = Readonly<{ language: string; top: string }>;

const subscribeToYear = () => () => undefined;
const getCurrentYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export function CurrentYear() {
  const year = useSyncExternalStore(subscribeToYear, getCurrentYear, getServerYear);
  return <>{year}</>;
}

export function FooterControls({ locale: initialLocale, copy }: Readonly<{ locale: Locale; copy: FooterControlCopy }>) {
  const { locale, setLocale } = useLocale();
  const activeLocale = locale ?? initialLocale;

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="flex flex-wrap items-center gap-5 sm:justify-end">
      <LanguageSwitcher locale={activeLocale} onSelect={setLocale} label={copy.language} />
      <button type="button" onClick={scrollToTop} className="editorial-interactive inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-semibold text-[#1E3A5F] hover:text-[#E87524] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">
        <span>{copy.top}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none"><path d="M12 20V4m-7 7 7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
