import type { Locale } from "@/lib/LocaleProvider";

export type AppFeature = Readonly<{
  label: string;
  icon: "check" | "source" | "signal" | "choice";
}>;

export type AppSectionCopy = Readonly<{
  eyebrow: string;
  title: string;
  intro: string;
  appStoreHint: string;
  googlePlayHint: string;
  comingSoon: string;
  storeLabel: string;
  phoneLabel: string;
  features: readonly [AppFeature, AppFeature, AppFeature, AppFeature];
}>;

export const APP_SECTION_COPY: Record<Locale, AppSectionCopy> = {
  pl: {
    eyebrow: "04 / Aplikacja",
    title: "Wiedza zaczyna się od sprawdzania.",
    intro: "Ta strona wyznacza kierunek. W aplikacji Paradox ćwiczysz pracę z faktami, źródłami i decyzjami w sytuacjach z życia sieci.",
    appStoreHint: "Pobierz w",
    googlePlayHint: "Pobierz z",
    comingSoon: "Wkrótce",
    storeLabel: "Pobierz aplikację Paradox",
    phoneLabel: "Telefon z aplikacją Paradox",
    features: [
      { label: "Sprawdź fakt", icon: "check" },
      { label: "Oceń źródło", icon: "source" },
      { label: "Rozpoznaj treść AI", icon: "signal" },
      { label: "Wybierz reakcję", icon: "choice" },
    ],
  },
  en: {
    eyebrow: "04 / The app",
    title: "Knowledge starts with checking.",
    intro: "This site points the way. In the Paradox app, practice working with facts, sources, and decisions in real online situations.",
    appStoreHint: "Download on the",
    googlePlayHint: "Get it on",
    comingSoon: "Coming soon",
    storeLabel: "Download the Paradox app",
    phoneLabel: "Phone displaying the Paradox app",
    features: [
      { label: "Check a claim", icon: "check" },
      { label: "Assess a source", icon: "source" },
      { label: "Spot AI content", icon: "signal" },
      { label: "Choose a response", icon: "choice" },
    ],
  },
};
