import type { Locale } from "./LocaleProvider";

export const LOCALE_COOKIE = "paradox-locale";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "pl";
}

function localeFromLanguageTag(languageTag: string): Locale | null {
  const normalized = languageTag.trim().toLowerCase();
  if (normalized === "pl" || normalized.startsWith("pl-")) return "pl";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  return null;
}

function localeFromAcceptLanguage(headerValue: string): Locale | null {
  const preferences = headerValue
    .split(",")
    .map((entry, order) => {
      const [tag, ...parameters] = entry.trim().split(";");
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const quality = qualityParameter ? Number(qualityParameter.trim().slice(2)) : 1;
      return { tag, quality: Number.isFinite(quality) ? quality : 0, order };
    })
    .filter(({ quality }) => quality > 0 && quality <= 1)
    .sort((left, right) => right.quality - left.quality || left.order - right.order);

  for (const preference of preferences) {
    const locale = localeFromLanguageTag(preference.tag);
    if (locale) return locale;
  }
  return null;
}

export function resolveLocale(
  cookieValue?: string | null,
  queryValue?: string | null,
  acceptLanguage?: string | null,
): Locale {
  if (isLocale(queryValue)) return queryValue;
  if (isLocale(cookieValue)) return cookieValue;
  if (acceptLanguage) return localeFromAcceptLanguage(acceptLanguage) ?? "en";
  return "en";
}
