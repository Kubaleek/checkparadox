"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { localizedHref } from "@/lib/locale-path";
import type { Locale } from "@/lib/LocaleProvider";

type LanguageSwitcherProps = Readonly<{
  locale: Locale;
  onSelect: (locale: Locale) => void;
  label: string;
}>;

const LOCALE_META: Record<Locale, { name: string }> = {
  en: { name: "English" },
  pl: { name: "Polski" },
};

function FlagIcon({ locale }: { locale: Locale }) {
  if (locale === "pl") {
    return <svg aria-hidden="true" className="size-4.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(28,30,29,0.18)]" viewBox="0 0 24 24"><rect width="24" height="12" y="0" fill="#FFFFFF" /><rect width="24" height="12" y="12" fill="#DC143C" /></svg>;
  }
  return <svg aria-hidden="true" className="size-4.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(28,30,29,0.18)]" viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169" /><path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" /><path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2.2" /><path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.5" /><path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.8" /></svg>;
}

export function LanguageSwitcher({ locale, onSelect, label }: LanguageSwitcherProps) {
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div aria-label={label} className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#172638]/10 bg-white/75 p-0.5" role="group">
      {(["en", "pl"] as const).map((option) => {
        const isActive = locale === option;
        const languageName = LOCALE_META[option].name;
        const prefetchLocale = () => {
          if (!isActive) router.prefetch(localizedHref(option, pathname));
        };

        return (
          <button
            key={option}
            aria-label={languageName}
            aria-pressed={isActive}
            aria-busy={isPending || undefined}
            title={languageName}
            className={`inline-flex size-8 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${isActive ? "scale-105 bg-[#1E3A5F] ring-2 ring-[#1E3A5F]/25" : "opacity-75 hover:scale-105 hover:bg-[#172638]/6 hover:opacity-100"}`}
            lang={option}
            onFocus={prefetchLocale}
            onClick={() => startTransition(() => onSelect(option))}
            onPointerEnter={prefetchLocale}
            type="button"
          >
            <FlagIcon locale={option} />
          </button>
        );
      })}
    </div>
  );
}
