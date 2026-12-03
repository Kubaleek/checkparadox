import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LanguageSwitcher } from "@/ui/atoms/language-switcher";
import { Logo } from "@/ui/atoms/logo";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/ui/atoms/navigation-menu";
import { SocialLinks } from "@/ui/molecules/social-links";
import type { NavbarCopy } from "./navbar-copy";
import { localizedHref } from "@/lib/locale-path";

type NavbarDesktopProps = Readonly<{
  copy: NavbarCopy;
  locale: "en" | "pl";
  onLocaleChange: (locale: "en" | "pl") => void;
}>;

const itemClass =
  "editorial-interactive inline-flex h-10 w-max items-center justify-center rounded-full px-2.5 text-xs font-medium text-[#172638]/80 transition-colors hover:bg-[#1E3A5F]/10! hover:text-[#93400A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] xl:px-3 lg:text-sm";

function SectionLinks({ copy, locale }: Readonly<{ copy: NavbarCopy; locale: "en" | "pl" }>) {
  return (
    <div className="flex items-center gap-1">
      <Link href={localizedHref(locale, "/#signal-literacy")} className={itemClass}>{copy.signals}</Link>
      <Link href={localizedHref(locale, "/#how-we-work")} className={itemClass}>{copy.method}</Link>
      <Link href={localizedHref(locale, "/#app")} className={itemClass}>{copy.app}</Link>
      <Link href={localizedHref(locale, "/#collaboration")} className={itemClass}>{copy.collaboration}</Link>
    </div>
  );
}

function BrandLink({ label, locale }: Readonly<{ label: string; locale: "en" | "pl" }>) {
  return (
    <Link
      aria-label={label}
      className="editorial-interactive group inline-flex shrink-0 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
      href="/"
    >
      <Logo decorative priority variant="wordmark" className="h-8 w-auto xl:h-9" />
    </Link>
  );
}

function Actions({
  copy,
  locale,
  onLocaleChange,
}: NavbarDesktopProps) {
  return (
    <div className="flex shrink-0 items-center justify-end gap-3">
      <LanguageSwitcher label={copy.language} locale={locale} onSelect={onLocaleChange} />
      <Link
        className="editorial-interactive group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1E3A5F] px-4 text-sm font-semibold leading-tight text-[#F4F7FB] transition-colors hover:bg-[#162F4C] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#172638] motion-reduce:transition-none"
        href={localizedHref(locale, "/#collaboration")}
      >
        <span>{copy.updates}</span>
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

export function NavbarDesktop({
  copy,
  locale,
  onLocaleChange,
}: NavbarDesktopProps) {
  return (
    <NavigationMenu
      aria-label={copy.navigation}
      className="pointer-events-auto mx-auto flex! h-19! w-full! max-w-6xl! flex-none! items-center rounded-full border border-[#172638]/10 bg-[#F4F7FB] px-4 shadow-[0_8px_30px_rgba(28,30,29,0.06)] backdrop-blur-xl sm:px-6"
    >
      <div className="flex w-full items-center justify-between gap-4 xl:hidden">
        <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
          <BrandLink label={copy.home} locale={locale} />
          <div className="flex min-w-0 items-center justify-between gap-1">
            <SectionLinks copy={copy} locale={locale} />
          </div>
        </div>
        <Actions copy={copy} locale={locale} onLocaleChange={onLocaleChange} />
      </div>

      <NavigationMenuList className="hidden! w-full! flex-none! grid-cols-[auto_1fr_auto_1fr_auto]! items-center! justify-normal! gap-0 xl:grid!">
        <NavigationMenuItem className="col-start-1 flex items-center">
          <SocialLinks />
        </NavigationMenuItem>

        <NavigationMenuItem className="col-start-2 flex items-center justify-end gap-1.5 pr-3">
          <NavigationMenuLink render={<Link href={localizedHref(locale, "/#signal-literacy")} />} className={itemClass}>
            {copy.signals}
          </NavigationMenuLink>
          <NavigationMenuLink render={<Link href={localizedHref(locale, "/#how-we-work")} />} className={itemClass}>
            {copy.method}
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem className="col-start-3 flex items-center justify-center">
          <BrandLink label={copy.home} locale={locale} />
        </NavigationMenuItem>

        <NavigationMenuItem className="col-start-4 flex items-center gap-1.5 pl-3">
          <NavigationMenuLink render={<Link href={localizedHref(locale, "/#app")} />} className={itemClass}>
            {copy.app}
          </NavigationMenuLink>
          <NavigationMenuLink render={<Link href={localizedHref(locale, "/#collaboration")} />} className={itemClass}>
            {copy.collaboration}
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem className="col-start-5 flex items-center justify-end gap-3">
          <Actions copy={copy} locale={locale} onLocaleChange={onLocaleChange} />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
