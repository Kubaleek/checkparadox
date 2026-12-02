import { AppSection } from "./sections/app-section";
import { CollaborationSection } from "./sections/collaboration-section";
import { HeroSection } from "./sections/hero-section";
import { HowWeWorkSection } from "./sections/how-we-work-section";
import { PracticeSection } from "./sections/practice-section";
import { ProjectFilmSection } from "./sections/project-film-section";
import { TeamSection } from "./sections/team-section";
import type { Locale } from "@/lib/LocaleProvider";

export function HomeSections({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <>
      <HeroSection locale={locale} />
      <ProjectFilmSection locale={locale} />
      <PracticeSection locale={locale} />
      <HowWeWorkSection locale={locale} />
      <AppSection locale={locale} />
      <TeamSection locale={locale} />
      <CollaborationSection locale={locale} />
    </>
  );
}
