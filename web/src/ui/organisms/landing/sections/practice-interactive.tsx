"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRACTICE_SECTION_COPY, type PracticeStage } from "@/content/practice-section";
import { PracticeArtwork } from "@/artwork";
import type { Locale } from "@/lib/LocaleProvider";

export function PracticeInteractive({ locale }: Readonly<{ locale: Locale }>) {
  const [stage, setStage] = useState<PracticeStage>(0);
  const copy = PRACTICE_SECTION_COPY[locale];
  const activeStep = copy.steps[stage];

  return (
    <div className="mt-2 grid w-full gap-8 xl:mt-0 xl:h-110 xl:flex-none xl:grid-cols-[minmax(14rem,0.82fr)_minmax(25rem,1.42fr)_minmax(15rem,0.86fr)] xl:items-center xl:gap-8 2xl:gap-10">
      <aside aria-labelledby="practice-steps-title" className="order-1 flex flex-col gap-4 xl:order-1 xl:col-start-1 xl:min-h-0">
        <div>
          <h3 id="practice-steps-title" className="font-heading text-xl font-semibold sm:text-2xl">{copy.stepsLabel}</h3>
          <ol className="mt-3 flex w-full flex-col gap-2">
            {copy.steps.map((step, index) => {
              const selected = stage === index;
              return (
                <li key={step.label}>
                  <button type="button" aria-pressed={selected} onClick={() => setStage(index as PracticeStage)} className={`editorial-interactive group flex min-h-12 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-offset-3 focus-visible:outline-[#1E3A5F] sm:min-h-14 sm:px-4 ${selected ? "border-[#1E3A5F] bg-[#1E3A5F] text-[#F4F7FB]" : "border-[#1E3A5F]/20 bg-white/45 text-[#172638] hover:border-[#1E3A5F]/55 hover:bg-white/80"}`}>
                    <span className={`font-mono text-xs font-bold sm:text-sm ${selected ? "text-[#F8D8B5]" : "text-[#A84D12]"}`}>0{index + 1}</span>
                    <span className="flex-1 text-base font-semibold sm:text-lg">{step.label}</span>
                    <ArrowRight aria-hidden="true" className={`size-4 ${selected ? "text-[#F8D8B5]" : "text-[#1E3A5F]"}`} />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <div className="order-2 flex w-full flex-col items-start gap-2 sm:min-h-108 xl:order-2 xl:col-start-2 xl:h-full xl:min-h-0 xl:justify-center">
        <div className="relative isolate aspect-[1.48/1] w-full overflow-hidden rounded-3xl sm:rounded-[1.75rem] xl:aspect-auto xl:h-[min(100%,40rem)] xl:min-h-0">
          <PracticeArtwork stage={stage} />
          <article className="absolute left-1/2 top-1/2 z-10 flex w-[78%] max-w-140 -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-2 rounded-2xl border border-[#1E3A5F]/20 bg-[#F4F7FB] p-4 shadow-[0_14px_36px_rgba(28,30,29,0.16)] sm:w-[68%] sm:gap-3 sm:rounded-3xl sm:p-6 xl:p-7">
            <p className="rounded-full bg-[#E87524]/10 px-3 py-1 text-[0.68rem] font-bold text-[#A84D12] sm:text-xs">{copy.fiction}</p>
            <h3 className="font-heading text-base font-semibold leading-relaxed tracking-[-0.02em] sm:text-xl lg:text-2xl">{copy.post}</h3>
            <p className="border-l-[3px] border-[#E87524] pl-3 text-sm font-medium leading-relaxed text-[#A84D12] sm:text-base">“{copy.pressure}”</p>
            <p className="text-xs leading-relaxed text-[#35465A] sm:text-sm">{copy.sourceHint}</p>
          </article>
        </div>
      </div>

      <aside aria-labelledby="practice-action-title" aria-live="polite" aria-atomic="true" className="order-3 flex flex-col items-start gap-4 xl:order-3 xl:col-start-3 xl:justify-center">
        <h3 id="practice-action-title" className="font-heading text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{activeStep.question}</h3>
        <div className="flex flex-col items-start gap-3 border-l-4 border-[#E87524] bg-[#1E3A5F]/6 px-4 py-4 sm:px-5 sm:py-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1E3A5F] sm:text-sm"><Check aria-hidden="true" className="size-4" />{copy.actionLabel}</p>
          <p className="text-sm leading-relaxed text-[#172638] sm:text-base">{activeStep.action}</p>
        </div>
      </aside>
    </div>
  );
}
