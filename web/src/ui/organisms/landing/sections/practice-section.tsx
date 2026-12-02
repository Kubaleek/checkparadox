import { PRACTICE_SECTION_COPY } from "@/content/practice-section";
import type { Locale } from "@/lib/LocaleProvider";
import { Reveal, RevealItem } from "@/ui/atoms";
import { PracticeInteractive } from "./practice-interactive";

const CONTENT = PRACTICE_SECTION_COPY;

export function PracticeSection({ locale }: Readonly<{ locale: Locale }>) {
  const copy = CONTENT[locale];
  return (
    <Reveal as="section" id="practice" aria-labelledby="practice-title" className="scroll-mt-28 border-y border-[#172638]/10 bg-transparent py-6 text-[#172638] sm:scroll-mt-32 sm:py-8 xl:px-4 xl:pt-8 xl:pb-2">
      <div className="mx-auto flex w-full max-w-375 flex-col gap-6 bg-[#F4F7FB] px-5 py-6 sm:gap-8 sm:px-8 sm:py-7 xl:gap-3 xl:px-12 xl:py-5 2xl:px-16">
        <RevealItem as="header" className="flex shrink-0 flex-col items-start gap-2 xl:gap-3">
          <div className="flex flex-col items-start gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#93400A] sm:text-sm">{copy.eyebrow}</p>
            <h2 id="practice-title" className="max-w-4xl font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl xl:text-[2.65rem]">{copy.title}</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#35465A] sm:text-base xl:pb-1">{copy.intro}</p>
        </RevealItem>
        <PracticeInteractive locale={locale} />
      </div>
    </Reveal>
  );
}
