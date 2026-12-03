import { FOOTER_COPY, type FooterCopy } from "@/content/footer";
import type { Locale } from "@/lib/LocaleProvider";
import { CloseArtwork } from "@/artwork/footer";
import { Container, Logo, Reveal, RevealItem } from "@/ui/atoms";
import Link from "next/link";
import { localizedHref } from "@/lib/locale-path";
import { CurrentYear, FooterControls } from "./footer-controls";

const COPY = FOOTER_COPY;

export function Footer({ locale }: Readonly<{ locale: Locale }>) {
  const copy: FooterCopy = COPY[locale];
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <Reveal as="footer" className="relative isolate overflow-hidden border-t border-[#C8D4E2] bg-[#F4F7FB] px-5 pb-5 pt-10 sm:px-8 sm:pt-14">
      <CloseArtwork />
      <Container padding="none" className="relative">
        <RevealItem className="grid gap-8 border-b border-[#C8D4E2] pb-8 sm:gap-10 sm:pb-10 md:grid-cols-[minmax(0,1.5fr)_minmax(9rem,.65fr)_minmax(12rem,.9fr)] md:gap-10 lg:gap-16">
          <div className="max-w-md">
            <Link aria-label={copy.logoLabel} className="inline-flex rounded-sm focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#E87524]" href="/">
              <Logo decorative priority variant="wordmark" className="h-8 w-auto xl:h-9" />
            </Link>
            <p className="mt-3 text-sm leading-6 text-[#172638]/85 sm:text-base sm:leading-7">{copy.mission}</p>
            <p className="mt-4 border-l-2 border-[#E87524] pl-3 text-xs font-medium leading-5 text-[#1E3A5F]">{copy.origin}</p>
          </div>
          <nav aria-label={copy.navHeading}>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[.14em] text-[#1E3A5F]">{copy.navHeading}</h2>
            <ul className="mt-3 space-y-3">
              <li><a href={localizedHref(locale, "/#app")} className="editorial-interactive inline-flex min-h-9 items-center text-base text-[#172638] underline-offset-4 hover:text-[#E87524] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">{copy.app}</a></li>
              <li><a href={localizedHref(locale, "/#signal-literacy")} className="editorial-interactive text-sm text-[#172638] underline-offset-4 hover:text-[#E87524] hover:underline focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">{copy.signals}</a></li>
              <li><a href={localizedHref(locale, "/#how-we-work")} className="editorial-interactive text-sm text-[#172638] underline-offset-4 hover:text-[#E87524] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">{copy.howWeWork}</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[.16em] text-[#1E3A5F]">{copy.contactHeading}</h2>
            {contactEmail && <a href={`mailto:${contactEmail}`} className="editorial-interactive mt-3 inline-flex min-h-9 items-center text-base font-semibold text-[#172638] underline decoration-[#E87524]/60 underline-offset-4 hover:text-[#E87524] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">{copy.emailLabel}</a>}
            <a href={localizedHref(locale, "/#collaboration")} className="editorial-interactive mt-3 inline-flex min-h-9 items-center text-base font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#E87524] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#E87524]">{copy.collaboration}</a>
          </div>
        </RevealItem>
        <RevealItem index={1} staggerMs={75} className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-[#172638]/70">Paradox © <CurrentYear />. {copy.rights}</p>
          <FooterControls locale={locale} copy={{ language: copy.language, top: copy.top }} />
        </RevealItem>
      </Container>
    </Reveal>
  );
}
