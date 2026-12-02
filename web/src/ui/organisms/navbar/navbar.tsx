"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { NAVBAR_TEXT } from "./navbar-copy";
import { NavbarDesktop } from "./navbar-desktop";
import { NavbarMobile } from "./navbar-mobile";
import { Reveal } from "@/ui/atoms";

export default function Navbar() {
  const { locale, setLocale } = useLocale();
  const copy = NAVBAR_TEXT[locale];
  return (
    <Reveal as="header" immediate className="pointer-events-none sticky top-4 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="pointer-events-auto">
        <div className="lg:hidden"><NavbarMobile copy={copy} locale={locale} onLocaleChange={setLocale} /></div>
        <div className="hidden lg:block"><NavbarDesktop copy={copy} locale={locale} onLocaleChange={setLocale} /></div>
      </div>
    </Reveal>
  );
}
