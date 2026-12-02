"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { NAVBAR_TEXT } from "./navbar-copy";
import { NavbarDesktop } from "./navbar-desktop";
import { NavbarMobile } from "./navbar-mobile";
import { Reveal } from "@/ui/atoms";

export function NavbarClient({ initialLocale }: Readonly<{ initialLocale: "en" | "pl" }>) {
  const { locale, setLocale } = useLocale();
  const activeLocale = locale ?? initialLocale;
  const copy = NAVBAR_TEXT[activeLocale];

  return (
    <Reveal as="header" immediate className="pointer-events-none sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="pointer-events-auto">
        <div className="lg:hidden"><NavbarMobile copy={copy} locale={activeLocale} onLocaleChange={setLocale} /></div>
        <div className="hidden lg:block"><NavbarDesktop copy={copy} locale={activeLocale} onLocaleChange={setLocale} /></div>
      </div>
    </Reveal>
  );
}
