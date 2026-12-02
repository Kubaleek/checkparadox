import type { Locale } from "@/lib/LocaleProvider";

export type ProjectFilmCopy = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  duration: string;
  status: string;
  playUnavailable: string;
  access: string;
  previewLabel: string;
}>;

export const PROJECT_FILM_COPY: Record<Locale, ProjectFilmCopy> = {
  en: {
    eyebrow: "Why Paradox exists",
    title: "Before you believe it, take a closer look.",
    description: "A short film about the project and why it started: how easy it is to get pulled into rushed claims, AI noise, and one-sided stories online, and why we wanted a space to pause, check sources, and think more carefully.",
    duration: "About one minute",
    status: "Film in preparation · 01",
    playUnavailable: "Film is not available to play yet",
    access: "Captions and transcript planned",
    previewLabel: "Why we built Paradox",
  },
  pl: {
    eyebrow: "Dlaczego powstał Paradox",
    title: "Zanim uwierzysz, przyjrzyj się bliżej.",
    description: "Krótki film o projekcie i powodach jego powstania: o tym, jak łatwo w sieci ulec pośpiechowi, szumowi AI i jednostronnym opowieściom, oraz dlaczego chcieliśmy stworzyć przestrzeń, by zatrzymać się, sprawdzić źródła i myśleć uważniej.",
    duration: "Około minuty",
    status: "Film w przygotowaniu · 01",
    playUnavailable: "Filmu nie można jeszcze odtworzyć",
    access: "W planach napisy i transkrypcja",
    previewLabel: "Dlaczego powstał Paradox",
  },
};
