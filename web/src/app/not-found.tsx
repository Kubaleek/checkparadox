import { cookies } from "next/headers";
import { NotFoundView } from "./[locale]/not-found";
import { LOCALE_COOKIE, isLocale } from "@/lib/locale";

export const instant = false;

export default async function NotFound() {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  return <NotFoundView locale={isLocale(savedLocale) ? savedLocale : "en"} />;
}
