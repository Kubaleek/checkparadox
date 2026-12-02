import type { Locale } from "@/lib/LocaleProvider";

export type SectionLabelCopy = Readonly<{
  projectFilm: string;
  practice: string;
  howWeWork: string;
}>;

export const SECTION_LABELS: Record<Locale, SectionLabelCopy> = {
  pl: {
    projectFilm: "01 / Film o projekcie",
    practice: "02 / Praktyka",
    howWeWork: "03 / Jak działamy",
  },
  en: {
    projectFilm: "01 / Project film",
    practice: "02 / Practice",
    howWeWork: "03 / How we work",
  },
};
