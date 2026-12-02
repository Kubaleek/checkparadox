import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";
import type { Locale } from "@/lib/LocaleProvider";
import { LOCALE_COOKIE, isLocale } from "@/lib/locale";

export type NotFoundCopy = Readonly<{
  eyebrow: string;
  title: string;
  message: string;
  home: string;
  practice: string;
}>;

export const NOT_FOUND_COPY: Record<Locale, NotFoundCopy> = {
  pl: {
    eyebrow: "BŁĄD / 404",
    title: "Ta strona wymknęła się z kadru.",
    message: "Adres nie prowadzi do treści. Wróć na początek albo przejdź do praktyki sprawdzania informacji.",
    home: "Wróć na stronę główną",
    practice: "Przejdź do praktyki",
  },
  en: {
    eyebrow: "ERROR / 404",
    title: "This page slipped out of frame.",
    message: "This address does not lead to a page. Return home or jump into the practice of checking information.",
    home: "Return to the homepage",
    practice: "Explore the practice",
  },
};

export function NotFoundView({ locale }: Readonly<{ locale: Locale }>) {
  const copy = NOT_FOUND_COPY[locale];
  return (
    <section aria-labelledby="not-found-title" className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7FB] px-5 py-20 sm:px-8">
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm font-bold uppercase tracking-[.18em] text-[#93400A]">{copy.eyebrow}</p>
          <p aria-hidden="true" className="mt-5 font-heading text-[clamp(6rem,24vw,15rem)] font-bold leading-[.8] -tracking-widest text-[#1E3A5F]">404</p>
          <h1 id="not-found-title" className="mx-auto mt-8 max-w-xl text-balance font-heading text-3xl font-semibold leading-tight tracking-[-.045em] text-[#172638] sm:text-5xl">{copy.title}</h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#526174] sm:text-lg">{copy.message}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={`/`} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold text-[#F4F7FB] transition-colors hover:bg-[#162F4C] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] motion-reduce:transition-none">{copy.home}</Link>
            <Link href={`/#practice`} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#1E3A5F]/35 bg-[#F4F7FB] px-6 py-3 text-sm font-semibold text-[#172638] transition-colors hover:border-[#E87524] hover:text-[#93400A] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] motion-reduce:transition-none">{copy.practice}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

async function LocalizedNotFound() {
  const cookieStore = await cookies();
  const localeValue = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale: Locale = isLocale(localeValue) ? localeValue : "en";
  return <NotFoundView locale={locale} />;
}

export default function NotFound() {
  return (
    <Suspense fallback={<NotFoundView locale="en" />}>
      <LocalizedNotFound />
    </Suspense>
  );
}
