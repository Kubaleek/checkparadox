import Image from "next/image";
import { APP_SECTION_COPY, type AppFeature } from "@/content/app-section";
import { BadgeIcon, ConnectorArtwork, PhoneBackdrop, StoreMark } from "@/artwork";
import type { Locale } from "@/lib/LocaleProvider";
import { Reveal, RevealItem } from "@/ui/atoms";

const CONTENT = APP_SECTION_COPY;

function StoreBadge({ href, store, hint, comingSoon }: Readonly<{ href: string; store: "apple" | "play"; hint: string; comingSoon: string }>) {
  const storeName = store === "apple" ? "App Store" : "Google Play";
  const className = "editorial-interactive inline-flex min-h-15 items-center rounded-lg bg-black px-4 py-2 text-xl tracking-wider text-white";
  const content = (
    <>
      <StoreMark store={store} />
      <span className="flex flex-col">
        <span className="text-left text-[10px] font-medium leading-none">{href ? hint : comingSoon}</span>
        <span className="whitespace-nowrap">{storeName}</span>
      </span>
    </>
  );

  if (!href) return <span aria-label={`${storeName}: ${comingSoon}`} className={className} role="img">{content}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`${className} cursor-pointer transition-colors hover:bg-[#111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] motion-reduce:transition-none`}>{content}</a>;
}

function FeatureBadge({ feature, index }: Readonly<{ feature: AppFeature; index: number }>) {
  const color = index % 2 === 0 ? "#1E3A5F" : "#E87524";
  return (
    <div className="editorial-interactive relative z-30 flex min-h-26 w-full max-w-54.5 items-center gap-3 rounded-xl border border-[#172638]/20 bg-[#F4F7FB] p-3 shadow-[0_4px_14px_rgba(28,30,29,0.06)] sm:min-h-28 sm:max-w-55 sm:flex-col sm:items-start sm:justify-between sm:p-4">
      <BadgeIcon icon={feature.icon} color={color} />
      <span className="max-w-34.5 text-sm font-semibold leading-snug text-[#172638] sm:text-[15px]">{feature.label}</span>
    </div>
  );
}

function Phone({ screenSrc, label }: Readonly<{ screenSrc?: string; label: string }>) {
  return (
    <div className="relative z-20 w-[min(58vw,270px)] rounded-[2.8rem] border-[7px] border-[#172638] bg-[#172638] p-1.5 shadow-[0_28px_70px_rgba(28,30,29,0.28)] sm:w-[min(40vw,300px)] lg:w-[min(29vw,310px)]">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-3 z-10 h-5 w-20.5 -translate-x-1/2 rounded-full bg-[#172638]" />
      <div className="relative aspect-9/19 overflow-hidden rounded-[2.25rem] bg-white">
        {screenSrc ? <Image src={screenSrc} alt={label} fill sizes="(max-width: 768px) 58vw, 310px" className="object-cover" /> : <div aria-hidden="true" className="h-full w-full" />}
      </div>
    </div>
  );
}

export function AppSection({ locale }: Readonly<{ locale: Locale }>) {
  const content = CONTENT[locale];
  const [fact, source, ai, choice] = content.features;
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";
  const googlePlayUrl = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? "";

  return (
    <Reveal as="section" id="app" aria-labelledby="app-title" className="relative isolate scroll-mt-24 overflow-hidden bg-[#F4F7FB] px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-10 xl:gap-16">
        <RevealItem className="relative z-10 flex flex-col items-start text-left">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A84D12] sm:text-sm">{content.eyebrow}</p>
          <h2 id="app-title" className="mt-5 max-w-xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-.055em] text-[#172638] sm:text-5xl lg:text-6xl xl:text-7xl">{content.title}</h2>
          <p className="mt-6 max-w-lg text-pretty text-base leading-7 text-[#172638]/90 sm:text-lg sm:leading-8">{content.intro}</p>
          <nav aria-label={content.storeLabel} className="mt-8 flex w-full flex-wrap justify-start gap-3 sm:w-auto sm:gap-4">
            <StoreBadge href={appStoreUrl} store="apple" hint={content.appStoreHint} comingSoon={content.comingSoon} />
            <StoreBadge href={googlePlayUrl} store="play" hint={content.googlePlayHint} comingSoon={content.comingSoon} />
          </nav>
        </RevealItem>
        <RevealItem index={1} staggerMs={75} className="relative isolate mx-auto grid min-h-160 w-full max-w-190 grid-cols-2 items-center gap-4 sm:min-h-182.5 sm:gap-8 lg:min-h-195 lg:grid-cols-1 lg:grid-rows-1">
          <ConnectorArtwork />
          <div className="relative z-30 order-2 col-span-2 grid grid-cols-2 justify-items-center gap-4 sm:gap-6 lg:absolute lg:inset-0 lg:block">
            <div className="w-full max-w-55 lg:absolute lg:left-0 lg:top-[15%]"><FeatureBadge feature={fact} index={0} /></div>
            <div className="w-full max-w-55 lg:absolute lg:bottom-[14%] lg:left-[2%]"><FeatureBadge feature={source} index={1} /></div>
            <div className="w-full max-w-55 lg:absolute lg:right-0 lg:top-[16%]"><FeatureBadge feature={ai} index={2} /></div>
            <div className="w-full max-w-55 lg:absolute lg:bottom-[13%] lg:right-[1%]"><FeatureBadge feature={choice} index={3} /></div>
          </div>
          <div className="relative z-20 order-1 col-span-2 row-start-1 flex min-h-117.5 items-center justify-center lg:col-span-1 lg:row-start-1 lg:min-h-190">
            <PhoneBackdrop />
            <Phone label={content.phoneLabel} />
          </div>
        </RevealItem>
      </div>
    </Reveal>
  );
}
