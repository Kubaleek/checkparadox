import type { Locale } from "@/lib/LocaleProvider";
import { COLLABORATION_COPY } from "@/content/collaboration";
import { CategoryMark, InvitationArtwork, OriginMark } from "@/artwork";
import { Container, Heading, Paragraph, Reveal, RevealItem } from "@/ui/atoms";

type CollaborationSectionProps = Readonly<{
  locale: Locale;
  logoSrc?: string;
  contactHref?: string;
}>;

type Category = (typeof COLLABORATION_COPY)[Locale]["categories"][number];
const COPY = COLLABORATION_COPY;

function CategoryTile({ category }: Readonly<{ category: Category }>) {
  const color = category.color === "green" ? "#1E3A5F" : "#E87524";
  return (
    <article className="editorial-interactive relative flex min-h-33 items-center gap-4 border-t border-[#172638]/20 bg-[#F4F7FB] px-3 py-5 hover:border-t-[#1E3A5F] sm:min-h-37.5 sm:gap-5 sm:px-5">
      <CategoryMark category={category} />
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em]" style={{ color }}>OPEN / {category.number}</p>
        <h3 className="mt-2 text-lg font-semibold leading-tight tracking-[-.02em] text-[#172638] sm:text-xl">{category.title}</h3>
      </div>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute bottom-0 right-2 h-5 w-5 translate-y-1/2 bg-[#F4F7FB]" fill="none"><path d="M12 2v20M2 12h20" stroke={color} strokeWidth="1.5" /></svg>
    </article>
  );
}

export function CollaborationSection({
  locale,
  logoSrc = "/assets/zwolnieni_z_teorii_logo.png",
  contactHref,
}: CollaborationSectionProps) {
  const copy = COPY[locale];

  return (
    <Reveal as="section" id="collaboration" aria-labelledby="collaboration-title" className="relative isolate overflow-hidden scroll-mt-24 border-t border-[#172638]/10 bg-[#F4F7FB] px-5 py-24 sm:px-8">
      <Container padding="none" className="relative">
        <header className="mx-auto mb-14 max-w-4xl text-center sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A84D12] sm:text-sm">{copy.eyebrow}</p>
          <Heading id="collaboration-title" size="xl" className="mt-5 text-balance leading-[1.04] tracking-tighter sm:text-5xl lg:text-6xl">{copy.title}</Heading>
          <Paragraph size="base" measure="wide" className="mx-auto mt-6 text-pretty leading-7 text-[#172638]/85 sm:text-lg sm:leading-8">{copy.intro}</Paragraph>
        </header>

        <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-16">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[.16em] text-[#1E3A5F]">{copy.originLabel}</p>
            <OriginMark logoSrc={logoSrc} />
            <p className="mt-3 max-w-md text-sm leading-6 text-[#172638]/70">{copy.originNote}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 sm:gap-x-8">
            {copy.categories.map((category, index) => (
              <RevealItem key={category.number} index={index} staggerMs={75}>
                <CategoryTile category={category} />
              </RevealItem>
            ))}
          </div>
        </div>

        <div className="relative isolate mt-14 overflow-hidden border-y border-[#1E3A5F]/25 bg-[#F4F7FB] px-6 py-8 sm:mt-20 sm:px-10 sm:py-10">
          <InvitationArtwork />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold tracking-[.18em] text-[#E87524]">PARADOX / OPEN CALL</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-.035em] text-[#172638] sm:text-3xl">{copy.inviteTitle}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#172638]/80 sm:text-base">{copy.inviteText}</p>
            </div>
            <a href={contactHref ?? `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""}`} aria-label={copy.ctaLabel} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162F4C] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#E87524] motion-reduce:transition-none">
              {copy.cta}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-3 h-4 w-4" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>
      </Container>
    </Reveal>
  );
}
