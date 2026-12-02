import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createLocaleMetadata } from "@/config/locale-metadata";
import { isLocale } from "@/lib/locale";
import { HomeSections } from "@/ui/organisms/landing/home-sections";

export const instant = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pl" }];
}

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createLocaleMetadata(locale);
}

export default async function LocaleHome({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeSections locale={locale} />;
}
