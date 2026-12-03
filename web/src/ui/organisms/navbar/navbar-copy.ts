import type { Locale } from "@/lib/LocaleProvider";

export type NavbarCopy = Readonly<{
  navigation: string;
  home: string;
  language: string;
  signals: string;
  method: string;
  app: string;
  collaboration: string;
  updates: string;
  openMenu: string;
  closeMenu: string;
}>;

export const NAVBAR_TEXT = {
  en: {
    navigation: "Main navigation",
    home: "Paradox home",
    language: "Choose language",
    signals: "AI & the network",
    method: "How it works",
    app: "App",
    collaboration: "Collaboration",
    updates: "Stay in the loop",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  pl: {
    navigation: "Nawigacja główna",
    home: "Paradox, strona główna",
    language: "Wybierz język",
    signals: "AI i sieć",
    method: "Jak działamy",
    app: "Aplikacja",
    collaboration: "Współpraca",
    updates: "Bądź na bieżąco",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
  },
} satisfies Record<Locale, NavbarCopy>;

export const NAV_LINK_CLASS =
  "whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-medium text-[#172638]/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/15 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] lg:text-sm";
