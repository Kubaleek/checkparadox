import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";
import { Badge, Button, Heading, Paragraph, ResponsiveImage, Reveal, RevealItem } from "@/ui/atoms";
import type { Locale } from "@/lib/LocaleProvider";

type HomeSectionProps = Readonly<{ locale: Locale }>;


export function HeroSection({ locale }: HomeSectionProps) {
  const {
    eyebrow,
    title,
    highlightedTitle,
    introduction,
    primaryAction,
    secondaryAction,
    imageAlt,
    principles,
  } = HOME_CONTENT[locale];

  return (
    <Reveal
      as="section"
      aria-labelledby="hero-title"
      className="mx-auto flex w-full max-w-352 flex-col gap-6 px-5 pb-16 pt-12 text-left sm:items-center sm:px-8 sm:pt-16 sm:text-center lg:pt-20"
    >
      <div className="flex flex-col gap-6 sm:items-center sm:gap-4">
        <RevealItem immediate index={0} staggerMs={75}>
          <Badge variant="outline" className="uppercase tracking-[0.12em]">
            {eyebrow}
          </Badge>
        </RevealItem>

        <RevealItem immediate index={1} staggerMs={75}>
          <Heading
            as="h1"
            id="hero-title"
            size="display"
            className="text-[clamp(3.25rem,9.5vw,7.5rem)] font-bold leading-[0.96] tracking-[-0.065em]"
          >
            <span className="block">{title}</span>
            <span className="mt-2 block font-light italic tracking-[-0.055em] text-[#E87524]">
              {highlightedTitle}
            </span>
          </Heading>
        </RevealItem>
      </div>

      <RevealItem immediate index={2} staggerMs={75}>
        <Paragraph tone="muted" size="lg" measure="normal" className="text-[#526174] lg:text-xl">
          {introduction}
        </Paragraph>
      </RevealItem>

      <RevealItem immediate index={3} staggerMs={75}>
        <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          <Button
            nativeButton={false}
            render={<Link href="#practice" />}
            className="h-12 rounded-none bg-[#E87524] px-6 text-sm font-semibold text-[#F4F7FB] hover:bg-[#9E3827] focus-visible:ring-[#1E3A5F] sm:min-w-58.5"
          >
            {primaryAction}
            <ArrowUpRight aria-hidden="true" />
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="#how-we-work" />}
            variant="outline"
            className="h-12 rounded-none border-[#CCD7E4] bg-[#F4F7FB] px-6 text-sm font-semibold text-[#172638] hover:border-[#1E3A5F] hover:bg-white focus-visible:ring-[#1E3A5F] sm:min-w-51.5"
          >
            {secondaryAction}
            <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </RevealItem>

      <RevealItem immediate index={4} staggerMs={75}>
        <figure className="mt-4 w-full overflow-hidden">
          <ResponsiveImage
            src="/hero-asset-image.svg"
            alt={imageAlt}
            width={1200}
            height={350}
            priority
            sizes="(max-width: 768px) 100vw, 120rem"
            frameClassName="aspect-[22/7]"
            className="object-contain"
          />
        </figure>
      </RevealItem>

      <RevealItem immediate index={5} staggerMs={75}>
        <ul className="relative grid w-full grid-cols-1 divide-y divide-white/20 rounded-xl bg-[#1E3A5F] px-5 text-[#F4F7FB] md:grid-cols-3 md:divide-x md:divide-y-0">
          {principles.map((principle) => (
            <li
              key={principle}
              className="flex min-h-16 items-center justify-center gap-4 px-4 py-4 text-xs font-semibold uppercase tracking-[0.04em] sm:px-6 md:min-h-20 lg:px-10"
            >
              <span>{principle}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </li>
          ))}
        </ul>
      </RevealItem>
    </Reveal>
  );
}
