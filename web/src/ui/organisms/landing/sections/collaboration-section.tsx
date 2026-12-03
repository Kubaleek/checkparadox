import type { Locale } from "@/lib/LocaleProvider";
import { COLLABORATION_COPY } from "@/content/collaboration";
import { CategoryMark, InvitationArtwork, OriginMark } from "@/artwork";
import { Reveal, RevealItem } from "@/ui/atoms";

type CollaborationSectionProps = Readonly<{
  locale: Locale;
  logoSrc?: string;
  contactHref?: string;
}>;

type Category = (typeof COLLABORATION_COPY)[Locale]["categories"][number];
const COPY = COLLABORATION_COPY;

function LogoSlot({ locale, index }: Readonly<{ locale: Locale; index: number }>) {
  return (
    <div
      aria-label={locale === "pl" ? `Miejsce na logo partnera ${index}` : `Partner logo slot ${index}`}
      className="flex aspect-[2/1] w-full min-w-0 items-center justify-center gap-1 overflow-hidden rounded-xl border border-dashed border-[#C8D4E2] bg-[#F4F7FB] px-2 py-2 sm:gap-2"
    >
      <svg aria-hidden="true" viewBox="0 0 48 32" className="h-auto max-h-[65%] w-10 max-w-[42%] shrink-0 text-[#426B99]/65 sm:w-12" fill="none">
        <rect x="3" y="3" width="42" height="26" rx="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M13 21 20 14l5 5 4-4 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="31" cy="11" r="2" fill="#E87524" />
      </svg>
      <span className="min-w-0 break-words font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#526174] sm:text-[10px]">{locale === "pl" ? "LOGO" : "LOGO"}</span>
    </div>
  );
}

function CategoryCard({ category, locale, index }: Readonly<{ category: Category; locale: Locale; index: number }>) {
  return (
    <article className="relative flex min-w-0 flex-col gap-3 rounded-2xl border border-[#C8D4E2] bg-white p-4 shadow-[0_10px_30px_rgba(23,38,56,0.045)] sm:gap-4 sm:p-5 lg:p-4">
      <div className="flex min-w-0 items-start gap-3">
        <CategoryMark category={category} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.1em] text-[#93400A] sm:text-sm">{category.number} / {locale === "pl" ? "PARTNERSTWO" : "PARTNERSHIP"}</span>
          <h3 className="break-words font-heading text-xl font-semibold leading-snug text-[#172638] sm:text-2xl">{category.title}</h3>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-2 border-t border-[#C8D4E2] pt-3 sm:gap-3 sm:pt-4" aria-label={locale === "pl" ? "Miejsca na logotypy partnerów" : "Partner logo spaces"}>
        <LogoSlot locale={locale} index={index * 2 + 1} />
        <LogoSlot locale={locale} index={index * 2 + 2} />
      </div>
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
    <Reveal as="section" id="collaboration" aria-labelledby="collaboration-title" className="relative isolate scroll-mt-24 overflow-hidden border-t border-[#172638]/10 bg-[#F4F7FB] px-5 py-10 text-[#172638] sm:px-8 sm:py-12 lg:py-16">
      <div className="relative mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-6 sm:gap-7 lg:gap-9">
        <RevealItem as="header" className="flex min-w-0 flex-col items-start gap-4">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#93400A] sm:text-sm">{copy.eyebrow}</p>
          <h2 id="collaboration-title" className="max-w-4xl break-words font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-6xl">{copy.title}</h2>
          <p className="max-w-3xl text-base leading-relaxed text-[#526174] sm:text-lg">{copy.intro}</p>
        </RevealItem>

        <div className="flex min-w-0 flex-col items-start gap-4 sm:gap-5">
          <RevealItem className="w-full">
            <article className="flex min-h-28 w-full max-w-md min-w-0 items-center justify-center rounded-3xl border border-[#C8D4E2] bg-white px-6 py-4 shadow-[0_12px_32px_rgba(23,38,56,0.045)] sm:min-h-32 sm:px-8">
              <OriginMark logoSrc={logoSrc} />
            </article>
          </RevealItem>
          <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-5">
            {copy.categories.map((category, index) => (
              <RevealItem key={category.number} index={index} staggerMs={70} className="min-w-0">
                <CategoryCard category={category} locale={locale} index={index} />
              </RevealItem>
            ))}
          </div>
        </div>

        <RevealItem className="relative isolate flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border border-[#C8D4E2] bg-white p-5 shadow-[0_12px_32px_rgba(23,38,56,0.05)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6 lg:px-8 lg:py-7">
          <InvitationArtwork />
          <div className="relative z-10 flex min-w-0 flex-col gap-2.5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#93400A]">PARADOX / OPEN CALL</p>
            <h3 className="break-words font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] text-[#172638] sm:text-3xl">{copy.inviteTitle}</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-[#526174] sm:text-base">{copy.inviteText}</p>
          </div>
          <a aria-label={copy.ctaLabel} href={contactHref ?? `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""}`} className="relative z-10 inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#1E3A5F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162F4C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524] sm:w-auto sm:px-6">
            <span>{copy.cta}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </RevealItem>
      </div>
    </Reveal>
  );
}
