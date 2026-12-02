import type { Locale } from "@/lib/LocaleProvider";

export type CollaborationCategory = Readonly<{
  title: string;
  number: string;
  color: "green" | "terra";
}>;

export type CollaborationCopy = Readonly<{
  eyebrow: string;
  title: string;
  intro: string;
  originLabel: string;
  originNote: string;
  inviteTitle: string;
  inviteText: string;
  cta: string;
  ctaLabel: string;
  categories: readonly [CollaborationCategory, CollaborationCategory, CollaborationCategory, CollaborationCategory];
}>;

export const COLLABORATION_COPY: Record<Locale, CollaborationCopy> = {
  pl: {
    eyebrow: "06 / Współpraca",
    title: "Paradox rośnie dzięki współpracy.",
    intro: "Rozwijamy projekt w ramach Zwolnionych z Teorii. Pozostałe miejsca zostawiamy otwarte dla organizacji, które chcą wspierać świadome podejście do informacji i AI.",
    originLabel: "Projekt realizowany w ramach",
    originNote: "To nasz punkt wyjścia. Pozostałe partnerstwa dopiero budujemy.",
    inviteTitle: "Znajdźmy wspólny kierunek.",
    inviteText: "Szukamy partnerów, patronów i osób, które chcą wzmacniać edukację medialną oraz odpowiedzialne korzystanie z AI.",
    cta: "Zostań partnerem",
    ctaLabel: "Napisz do zespołu Paradox o współpracy",
    categories: [
      { number: "01", title: "Patronat honorowy", color: "green" },
      { number: "02", title: "Partnerzy programu", color: "terra" },
      { number: "03", title: "Partnerzy społeczności", color: "terra" },
      { number: "04", title: "Patroni medialni", color: "green" },
    ],
  },
  en: {
    eyebrow: "06 / Collaboration",
    title: "Paradox grows through collaboration.",
    intro: "We are developing the project within Zwolnieni z Teorii. The remaining spaces are open to organizations that want to support thoughtful engagement with information and AI.",
    originLabel: "A project developed within",
    originNote: "This is our starting point. Other partnerships are still to come.",
    inviteTitle: "Let us find common ground.",
    inviteText: "We welcome partners, patrons, and people who want to strengthen media literacy and responsible use of AI.",
    cta: "Become a partner",
    ctaLabel: "Contact the Paradox team about collaboration",
    categories: [
      { number: "01", title: "Honorary patronage", color: "green" },
      { number: "02", title: "Program partners", color: "terra" },
      { number: "03", title: "Community partners", color: "terra" },
      { number: "04", title: "Media patrons", color: "green" },
    ],
  },
};
