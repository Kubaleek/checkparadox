import type { Metadata } from "next";
import type { Locale } from "@/lib/LocaleProvider";

export const LOCALE_TEXT = {
  en: {
    title: "Paradox | Spot AI tricks and digital scams",
    imageAlt: "Paradox English banner about AI literacy and online scams",
    socialImage: "/og-image-en.svg",
    description: "Paradox helps people of all ages check facts, verify sources, recognize AI manipulation, and make thoughtful decisions online.",
    openGraphLocale: "en_US",
    keywords: ["Paradox", "AI literacy", "information verification", "media literacy", "online scam prevention"],
  },
  pl: {
    title: "Paradox | Rozpoznawaj triki AI i oszustwa online",
    imageAlt: "Polski baner Paradox o rozpoznawaniu manipulacji AI i oszustw online",
    socialImage: "/og-image-pl.svg",
    description: "Paradox uczy osoby w każdym wieku sprawdzania faktów i źródeł, rozpoznawania manipulacji AI oraz świadomego reagowania w sieci.",
    openGraphLocale: "pl_PL",
    keywords: ["Paradox", "kompetencje cyfrowe", "weryfikacja informacji", "edukacja medialna", "bezpieczeństwo w sieci"],
  },
} as const satisfies Record<Locale, { title: string; description: string; openGraphLocale: string; keywords: readonly string[]; imageAlt: string; socialImage: string }>;

export function createLocaleMetadata(locale: Locale): Metadata {
  const copy = LOCALE_TEXT[locale];
  return {
    title: copy.title,
    description: copy.description,
    keywords: [...copy.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", pl: "/pl" },
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: "Paradox",
      title: copy.title,
      description: copy.description,
      locale: copy.openGraphLocale,
      alternateLocale: locale === "en" ? ["pl_PL"] : ["en_US"],
      images: [{ url: copy.socialImage, width: 1600, height: 840, alt: copy.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [copy.socialImage],
    },
  };
}
