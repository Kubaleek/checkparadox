import { Globe2, School, UsersRound } from "lucide-react";
import { FieldMap } from "@/artwork";
import { HOW_WE_WORK_COPY, type HowWeWorkGoal } from "@/content/how-we-work";
import type { Locale } from "@/lib/LocaleProvider";
import { Reveal, RevealItem } from "@/ui/atoms";

type HowWeWorkProps = Readonly<{ locale: Locale }>;

function GoalIcon({ symbol }: Readonly<{ symbol: HowWeWorkGoal["symbol"] }>) {
  if (symbol === "school") return <School aria-hidden="true" className="size-6" />;
  if (symbol === "community") return <UsersRound aria-hidden="true" className="size-6" />;
  return <Globe2 aria-hidden="true" className="size-6" />;
}

export function HowWeWorkSection({ locale }: HowWeWorkProps) {
  const copy = HOW_WE_WORK_COPY[locale];

  return (
    <Reveal as="section" id="how-we-work" aria-labelledby="how-we-work-title" className="relative scroll-mt-28 overflow-hidden border-y border-[#172638]/10 bg-[#F4F7FB] py-8 text-[#172638] sm:scroll-mt-32 sm:py-10 lg:py-14">
      <div className="mx-auto flex w-full max-w-375 flex-col gap-6 px-5 sm:gap-8 sm:px-8 lg:gap-10 lg:px-12">
        <RevealItem as="header" className="grid gap-4 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-10">
          <div className="flex flex-col items-start gap-4">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#A84D12]">{copy.eyebrow}</p>
            <h2 id="how-we-work-title" className="max-w-4xl font-heading text-3xl font-semibold leading-[1.06] tracking-tighter text-[#172638] sm:text-4xl lg:text-6xl">{copy.title}</h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-[#35465A] sm:text-lg lg:justify-self-end">{copy.intro}</p>
        </RevealItem>

        <RevealItem className="grid items-center gap-5 sm:gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 xl:gap-16">
          <article className="flex flex-col items-start gap-2.5 lg:pr-3">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#E87524]">{copy.manifestoLabel}</p>
            <h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">{copy.manifestoTitle}</h3>
            <p className="max-w-xl text-base leading-relaxed text-[#35465A] sm:text-lg">{copy.manifestoBody}</p>
          </article>
          <figure className="min-w-0">
            <FieldMap
              goals={copy.goals}
              desktopLabels={copy.desktopMapLabels}
              mobileLabels={copy.mobileMapLabels}
            />
            <figcaption className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#526174] sm:mt-3 sm:text-base"><span className="mt-2 size-2 shrink-0 rounded-full bg-[#E87524]" />{copy.direction}</figcaption>
          </figure>
        </RevealItem>

        <div className="flex flex-col items-start gap-6  mt-3">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#1E3A5F]">{copy.goalsLabel}</p>
          <ol className="grid w-full gap-6 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {copy.goals.map((goal, index) => (
              <RevealItem as="li" index={index} key={goal.number} className="flex min-w-0 items-start gap-3 sm:flex-row sm:gap-4">
                <div className="flex shrink-0 flex-col items-center">
                  <span className={`flex size-11 items-center justify-center rounded-2xl ${index === 1 ? "bg-[#1E3A5F] text-[#F4F7FB]" : index === 0 ? "bg-[#E87524] text-white" : "bg-[#1E3A5F]/10 text-[#1E3A5F]"}`}><GoalIcon symbol={goal.symbol} /></span>
                </div>
                <div className="flex min-w-0 flex-col items-start gap-1.5">
                  <p className="font-mono text-sm font-bold text-[#E87524]">{goal.number}</p>
                  <h3 className="font-heading text-lg font-semibold leading-snug text-[#172638] sm:text-xl">{goal.title}</h3>
                  <p className="text-sm leading-relaxed text-[#526174] sm:text-base">{goal.detail}</p>
                </div>
              </RevealItem>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}

