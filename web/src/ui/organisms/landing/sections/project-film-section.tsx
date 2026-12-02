import { Captions, Clock3, Film, Play } from "lucide-react";
import { SECTION_LABELS } from "@/content/section-labels";
import type { Locale } from "@/lib/LocaleProvider";
import { Reveal, RevealItem } from "@/ui/atoms";
import { PROJECT_FILM_COPY } from "@/content/project-film";

type ProjectFilmSectionProps = Readonly<{
  locale: Locale;
}>;

const COPY = PROJECT_FILM_COPY;

function RouteOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
      viewBox="0 0 1200 520"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M30 260H210C255 260 250 110 320 110H880C950 110 945 410 1010 410H1170"
        stroke="#1E3A5F"
        strokeOpacity=".2"
        strokeWidth="1.5"
        strokeDasharray="4 9"
      />
      <circle cx="210" cy="260" r="5" fill="#F4F7FB" fillOpacity=".2" stroke="#E87524" strokeOpacity=".2" strokeWidth="2" />
      <circle cx="990" cy="410" r="5" fill="#F4F7FB" fillOpacity=".2" stroke="#1E3A5F" strokeOpacity=".2" strokeWidth="2" />
      <path d="M574 70V450" stroke="#1E3A5F" strokeOpacity=".14" strokeDasharray="3 8" />
      <path d="M558 96h32M574 80v32M610 416h32M626 400v32" stroke="#1E3A5F" strokeOpacity=".35" />
    </svg>
  );
}

export function ProjectFilmSection({ locale }: ProjectFilmSectionProps) {
  const copy = COPY[locale];

  return (
    <Reveal
      as="section"
      aria-labelledby="project-film-title"
      className="scroll-mt-28 relative isolate overflow-hidden border-y border-[#172638]/10 bg-[#F4F7FB] sm:scroll-mt-32"
    >
      <RouteOverlay />

      <div className="relative mx-auto grid w-full max-w-368 items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(12rem,0.72fr)_minmax(30rem,1.8fr)_minmax(12rem,0.72fr)] lg:gap-8 lg:py-24">
        <RevealItem className="relative z-10 lg:pr-2">
          <p className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#93400A]">
            {SECTION_LABELS[locale].projectFilm}
          </p>
          <h2
            id="project-film-title"
            className="font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#172638] sm:text-4xl"
          >
            {copy.title}
          </h2>
        </RevealItem>

        <RevealItem className="relative z-10" style={{ "--reveal-delay": "75ms" } as React.CSSProperties}>
        <figure className="relative z-10">
          <div className="absolute -inset-3 -z-10 border border-[#1E3A5F]/20 sm:-inset-4" />
          <div className="relative aspect-[1.7/1] overflow-hidden border border-white/10 bg-[#111412] shadow-[0_24px_70px_rgba(28,30,29,0.24)]">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(33,78,67,0.36),transparent_68%)]" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-[#E87524]/10 via-transparent to-[#1E3A5F]/25" />
            <svg
              aria-hidden="true"
              viewBox="0 0 900 520"
              className="absolute inset-0 h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="film-link-a" x1="210" y1="135" x2="450" y2="390" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E87524" />
                  <stop offset="1" stopColor="#F5C08E" />
                </linearGradient>
                <linearGradient id="film-link-b" x1="460" y1="390" x2="700" y2="135" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#B8CDE3" />
                  <stop offset="1" stopColor="#1E3A5F" />
                </linearGradient>
              </defs>
              <path d="M50 260H205M695 260H850" stroke="#F4F7FB" strokeOpacity=".35" strokeDasharray="3 10" />
              <path d="M450 74V446" stroke="#F4F7FB" strokeOpacity=".22" strokeDasharray="3 10" />
              <path d="M205 260 310 125H420L490 260 420 395H310L205 260Z" stroke="url(#film-link-a)" strokeWidth="22" strokeLinejoin="miter" />
              <path d="M410 260 480 125H590L695 260 590 395H480L410 260Z" stroke="url(#film-link-b)" strokeWidth="22" strokeLinejoin="miter" />
              <path d="M105 225 145 190H180M720 330 760 365H795" stroke="#F4F7FB" strokeOpacity=".55" strokeWidth="2" />
              <circle cx="105" cy="225" r="5" fill="#111412" stroke="#F5C08E" strokeWidth="2" />
              <circle cx="795" cy="330" r="5" fill="#111412" stroke="#B8CDE3" strokeWidth="2" />
              <path d="M155 110h42M176 89v42M704 408h42M725 387v42" stroke="#F4F7FB" strokeOpacity=".45" strokeWidth="2" />
            </svg>
            <div className="absolute left-3 top-3 inline-flex items-center gap-2 border border-white/15 bg-black/55 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#F4F7FB] backdrop-blur-sm sm:left-4 sm:top-4">
              <Film aria-hidden="true" className="size-3.5 text-[#F5C08E]" />
              {copy.status}
            </div>
            <button
              type="button"
              disabled
              aria-label={copy.playUnavailable}
              className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-not-allowed items-center justify-center rounded-full border border-white/60 bg-[#E87524]/95 text-white shadow-[0_8px_28px_rgba(0,0,0,0.32)] opacity-95 sm:size-18"
            >
              <Play aria-hidden="true" className="ml-1 size-6 fill-current sm:size-7" />
            </button>
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-4 font-heading text-5xl font-semibold leading-none tracking-[-0.08em] text-white/20 sm:bottom-5 sm:right-6 sm:text-7xl"
            >
              01
            </span>
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#526174]">
            <span>PARADOX / {locale.toUpperCase()}</span>
            <span>{copy.previewLabel}</span>
          </figcaption>
        </figure>
        </RevealItem>

        <RevealItem className="relative z-10 lg:pl-2" style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A5F]">
            {copy.eyebrow}
          </p>
          <p className="text-sm leading-relaxed text-[#526174] sm:text-base">
            {copy.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#172638]/15 pt-4 text-xs font-medium text-[#1E3A5F]">
            <span className="inline-flex items-center gap-2">
              <Clock3 aria-hidden="true" className="size-4" />
              {copy.duration}
            </span>
            <span className="inline-flex items-center gap-2">
              <Captions aria-hidden="true" className="size-4" />
              {copy.access}
            </span>
          </div>
        </RevealItem>
      </div>
    </Reveal>
  );
}
