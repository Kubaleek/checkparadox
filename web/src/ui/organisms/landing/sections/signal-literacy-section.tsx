import { SIGNAL_LITERACY_COPY } from "@/content/signal-literacy";
import type { Locale } from "@/lib/LocaleProvider";
import { NetworkArtwork, SignalPathArtwork, SpeedArtwork, SyntheticArtwork } from "@/artwork";
import { Reveal, RevealItem } from "@/ui/atoms";

function SignalPath({ locale }: Readonly<{ locale: Locale }>) {
  const labels = SIGNAL_LITERACY_COPY[locale].stages;
  return (
    <figure className="flex min-w-0 flex-col gap-3 rounded-3xl border border-[#C8D4E2] bg-white p-4 shadow-[0_18px_50px_rgba(23,38,56,0.07)] sm:gap-5 sm:p-6 lg:p-8">
      <figcaption className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#526174]">{SIGNAL_LITERACY_COPY[locale].diagramLabel}</span>
        <span className="rounded-full bg-[#FAEADB] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#93400A]">{SIGNAL_LITERACY_COPY[locale].shortcut}</span>
      </figcaption>
      <SignalPathArtwork locale={locale} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3" aria-hidden="true">
        {labels.map((label, index) => (
          <div key={label} className="flex min-w-0 items-center gap-2 border-t border-[#C8D4E2] pt-2">
            <span className={`size-2 shrink-0 rounded-full ${index === 0 || index === 2 ? "bg-[#E87524]" : "bg-[#426B99]"}`} />
            <span className="min-w-0 wrap-break-word font-mono text-[9px] font-bold tracking-widest text-[#526174] sm:text-[10px]">{label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function SignalLiteracySection({ locale }: Readonly<{ locale: Locale }>) {
  const copy = SIGNAL_LITERACY_COPY[locale];
  const blocks = [
    { label: copy.speedLabel, title: copy.speedTitle, text: copy.speedText, visual: <SpeedArtwork /> },
    { label: copy.networkLabel, title: copy.networkTitle, text: copy.networkText, visual: <NetworkArtwork /> },
    { label: copy.syntheticLabel, title: copy.syntheticTitle, text: copy.syntheticText, visual: <SyntheticArtwork /> },
  ];

  return (
    <Reveal as="section" id="signal-literacy" aria-labelledby="signal-literacy-title" className="relative scroll-mt-28 overflow-hidden border-y border-[#172638]/10 bg-[#F4F7FB] py-10 text-[#172638] sm:scroll-mt-32 sm:py-14 lg:py-20">
      <div className="mx-auto flex w-full max-w-375 min-w-0 flex-col gap-6 px-5 sm:gap-8 sm:px-8 lg:gap-10 lg:px-12">
        <RevealItem as="header" className="flex min-w-0 flex-col items-start gap-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#A84D12]">{copy.eyebrow}</p>
          <h2 id="signal-literacy-title" className="max-w-3xl wrap-break-word font-heading text-3xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#172638] sm:text-4xl lg:text-6xl">{copy.title}</h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#35465A] sm:text-lg">{copy.intro}</p>
        </RevealItem>

        <RevealItem className="min-w-0"><SignalPath locale={locale} /></RevealItem>

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {blocks.map((block, index) => (
            <RevealItem as="article" index={index} key={block.label} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#C8D4E2] bg-white p-4 shadow-[0_8px_24px_rgba(23,38,56,0.04)] sm:p-5 lg:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#93400A]">{block.label}</span>
                {index > 1 && <span className="size-2 shrink-0 rounded-full bg-[#E87524]" />}
              </div>
              {block.visual}
              <h3 className="wrap-break-word font-heading text-lg font-semibold leading-snug text-[#172638]">{block.title}</h3>
              <p className="text-sm leading-relaxed text-[#526174]">{block.text}</p>
            </RevealItem>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
