import type { Metadata } from "next";
import { getRequestLocale } from "@/lib/request-locale";
import { LocaleProvider } from "@/lib/LocaleProvider";
import { createLocaleMetadata } from "@/config/locale-metadata";
import Navbar from "@/ui/organisms/navbar/navbar";
import { Footer } from "@/ui/organisms/footer/footer";
import { SkipLink } from "@/ui/atoms/skip-link";
import { HomeSections } from "@/ui/organisms/landing/home-sections";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return createLocaleMetadata(await getRequestLocale());
}

export default async function Home() {
  const pageLocale = await getRequestLocale();

  return (
    <LocaleProvider initialLocale={pageLocale}>
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HomeSections locale={pageLocale} />
      </main>
      <Footer locale={pageLocale} />
    </LocaleProvider>
  );
}
