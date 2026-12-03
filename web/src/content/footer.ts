import type { Locale } from "@/lib/LocaleProvider";

export type FooterCopy = Readonly<{
  logoLabel: string;
  mission: string;
  origin: string;
  navHeading: string;
  contactHeading: string;
  howWeWork: string;
  collaboration: string;
  app: string;
  signals: string;
  top: string;
  language: string;
  rights: string;
  emailLabel: string;
}>;

export const FOOTER_COPY: Record<Locale, FooterCopy> = {
  pl: {
    logoLabel: "Paradox, strona główna",
    mission: "Uczymy sprawdzać informacje, rozumieć źródła i reagować świadomie w świecie sieci oraz AI.",
    origin: "Projekt realizowany w ramach Zwolnionych z Teorii.",
    navHeading: "Na stronie",
    contactHeading: "Porozmawiajmy",
    howWeWork: "Jak działamy",
    collaboration: "Współpraca",
    app: "Aplikacja",
    signals: "AI i sieć",
    top: "Wróć na górę",
    language: "Wybierz język",
    rights: "Wszelkie prawa zastrzeżone.",
    emailLabel: "Napisz do nas",
  },
  en: {
    logoLabel: "Paradox home",
    mission: "We help people check information, understand sources, and respond thoughtfully in an online world shaped by AI.",
    origin: "A project developed within Zwolnieni z Teorii.",
    navHeading: "Explore",
    contactHeading: "Start a conversation",
    howWeWork: "How we work",
    collaboration: "Collaboration",
    app: "App",
    signals: "AI & the network",
    top: "Back to top",
    language: "Choose language",
    rights: "All rights reserved.",
    emailLabel: "Email the team",
  },
};
