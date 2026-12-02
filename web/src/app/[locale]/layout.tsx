import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LocaleProvider } from "@/lib/LocaleProvider";
import type { Locale } from "@/lib/LocaleProvider";
import Navbar from "@/ui/organisms/navbar/navbar";
import { Footer } from "@/ui/organisms/footer/footer";
import { SkipLink } from "@/ui/atoms/skip-link";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pl" }];
}


export default async function LocaleLayout({ children, params }: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (locale !== "pl" && locale !== "en") notFound();
  const routeLocale: Locale = locale;

  return (
    <LocaleProvider initialLocale={routeLocale}>
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer locale={routeLocale} />
    </LocaleProvider>
  );
}
