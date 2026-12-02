"use client";

import { useLocale } from "@/lib/LocaleProvider";

export function SkipLink() {
  const { locale } = useLocale();

  const label =
    locale === "pl" ? "Przejdź do treści głównej" : "Skip to main content";

  return (
    <a
      href="#main-content"
      className="fixed top-4 left-4 z-50 -translate-y-24 rounded-full bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground shadow-lg transition-transform duration-150 ease-out focus-visible:translate-y-0"
    >
      {label}
    </a>
  );
}
