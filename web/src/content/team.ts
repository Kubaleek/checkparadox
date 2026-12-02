import type { Locale } from "@/lib/LocaleProvider";
import type { TeamSocialKind } from "@/types/team";

export type TeamCopy = Readonly<{
  eyebrow: string;
  title: string;
  intro: string;
  memberLabel: string;
  socialLabels: Record<TeamSocialKind, string>;
  cityLabel: string;
  linkComingSoon: string;
}>;

export const TEAM_COPY: Record<Locale, TeamCopy> = {
  pl: {
    eyebrow: "05 / Zespół",
    title: "Nie musimy znać każdej odpowiedzi. Potrzebujemy lepszych pytań.",
    intro: "Tworzymy czteroosobowy zespół rozwijający międzynarodowy projekt od podstaw. Łączymy różne perspektywy i kompetencje ponad granicami, a spaja nas ciekawość oraz sprawdzanie informacji u źródła.",
    memberLabel: "Portret członka zespołu",
    socialLabels: { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", email: "Napisz e-mail" },
    cityLabel: "Miasto",
    linkComingSoon: "link wkrótce",
  },
  en: {
    eyebrow: "05 / The team",
    title: "We do not need every answer. We need better questions.",
    intro: "We are a four person team building an international project from the ground up. We bring different ideas and skills across borders, joined by curiosity and a desire to check information at its source.",
    memberLabel: "Team member portrait",
    socialLabels: { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", email: "Send an email" },
    cityLabel: "City",
    linkComingSoon: "link coming soon",
  },
};
