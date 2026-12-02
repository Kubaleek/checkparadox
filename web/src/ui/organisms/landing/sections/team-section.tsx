import { TEAM_COPY } from "@/content/team";
import { DEFAULT_TEAM_MEMBERS } from "@/content/team-members";
import type { TeamMember } from "@/types/team";
import type { Locale } from "@/lib/LocaleProvider";
import { Container, Heading, Paragraph, Reveal, RevealItem } from "@/ui/atoms";
import { TeamCards } from "./team-cards";

type TeamSectionProps = Readonly<{
  locale: Locale;
  members?: readonly TeamMember[];
}>;

const COPY = TEAM_COPY;

export function TeamSection({ locale, members }: TeamSectionProps) {
  const copy = COPY[locale];
  const roster = members ?? DEFAULT_TEAM_MEMBERS[locale];
  return (
    <Reveal as="section" id="team" aria-labelledby="team-title" className="relative isolate scroll-mt-24 overflow-hidden bg-[#F4F7FB] border-t border-[#172638]/10 px-5 py-24 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-[#1E3A5F]/10 lg:block" />
      <Container padding="none" className="relative">
        <RevealItem as="header" className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A84D12] sm:text-sm">{copy.eyebrow}</p>
          <Heading id="team-title" size="xl" className="mt-5 text-balance leading-[1.04] tracking-tighter sm:text-5xl lg:text-6xl">{copy.title}</Heading>
          <Paragraph size="base" measure="normal" className="mx-auto mt-6 text-pretty leading-7 text-[#172638]/80 sm:text-lg sm:leading-8">{copy.intro}</Paragraph>
        </RevealItem>
        <TeamCards members={roster} copy={copy} />
      </Container>
    </Reveal>
  );
}
