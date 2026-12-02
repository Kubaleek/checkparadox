"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from "@/ui/atoms/drawer";
import { LanguageSwitcher } from "@/ui/atoms/language-switcher";
import { Logo } from "@/ui/atoms/logo";
import { SocialLinks } from "@/ui/molecules/social-links";
import type { NavbarCopy } from "./navbar-copy";
import { localizedHref } from "@/lib/locale-path";

type NavbarMobileProps = Readonly<{
  copy: NavbarCopy;
  locale: "en" | "pl";
  onLocaleChange: (locale: "en" | "pl") => void;
}>;

export function NavbarMobile({
  copy,
  locale,
  onLocaleChange,
}: NavbarMobileProps) {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <nav
        aria-label={copy.navigation}
        className="relative mx-auto grid h-17 w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center rounded-2xl border border-[#172638]/10 bg-[#F4F7FB]/90 px-3 shadow-[0_8px_30px_rgba(28,30,29,0.06)] backdrop-blur-xl sm:h-19 sm:rounded-full sm:px-6"
      >
        <Link
          aria-label={copy.home}
          className="editorial-interactive group col-start-1 inline-flex items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
          href={`/${locale}`}
        >
          <Logo decorative priority variant="wordmark" className="h-7 w-auto max-w-32 sm:h-8 sm:max-w-none" />
        </Link>

        <div className="col-start-3 flex items-center justify-end">
          <DrawerTrigger
            render={
              <button
                type="button"
                aria-label={copy.openMenu}
                className="editorial-interactive inline-flex size-10 items-center justify-center rounded-full border border-[#172638]/12 bg-[#F4F7FB]/80 text-[#172638] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              />
            }
          >
            <Menu aria-hidden="true" className="size-5" />
          </DrawerTrigger>
        </div>
      </nav>

      <DrawerContent
        className="w-[min(88vw,24rem)] border-l border-[#172638]/10 bg-[#F4F7FB] px-5 pb-6 pt-5 text-[#172638]"
      >
        <div className="flex items-center justify-between border-b border-[#172638]/10 pb-4">
          <DrawerTitle className="font-heading text-lg font-semibold text-[#172638]">
            {copy.navigation}
          </DrawerTitle>
          <DrawerClose
            render={
              <button
                type="button"
                aria-label={copy.closeMenu}
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#172638]/12 text-[#172638] hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              />
            }
          >
            <X aria-hidden="true" className="size-5" />
          </DrawerClose>
        </div>

        <ul className="flex flex-col gap-1 py-4">
          <li><Link href={localizedHref(locale, "/#practice")} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-[#172638] hover:bg-white/70">{copy.practice}</Link></li>
          <li><Link href={localizedHref(locale, "/#how-we-work")} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-[#172638] hover:bg-white/70">{copy.method}</Link></li>
          <li><Link href={localizedHref(locale, "/#app")} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-[#172638] hover:bg-white/70">{copy.app}</Link></li>
          <li><Link href={localizedHref(locale, "/#collaboration")} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-[#172638] hover:bg-white/70">{copy.collaboration}</Link></li>
        </ul>

        <div className="mt-auto space-y-5 border-t border-[#172638]/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div onClick={() => setOpen(false)}><SocialLinks /></div>
            <LanguageSwitcher label={copy.language} locale={locale} onSelect={(nextLocale) => { onLocaleChange(nextLocale); setOpen(false); }} />
          </div>
          <Link
            href={localizedHref(locale, "/#collaboration")}
            onClick={() => setOpen(false)}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D9651A]/95 px-4 py-3 text-sm font-semibold text-[#F4F7FB] transition-colors hover:bg-[#E87524]"
          >
            <span>{copy.updates}</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
