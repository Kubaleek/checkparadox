"use client";

import { useLocale } from "@/lib/LocaleProvider";
import { SocialIcon, type SocialIconName } from "@/ui/atoms/social-icon";

export type SocialItem = Readonly<{
  id: string;
  label: string;
  href: string;
  icon: SocialIconName;
}>;

const SOCIAL_ITEMS: readonly SocialItem[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    icon: "facebook",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    icon: "instagram",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "",
    icon: "tiktok",
  },
];

type SocialLinksProps = Readonly<{
  items?: readonly SocialItem[];
  className?: string;
}>;

export function SocialLinks({
  items = SOCIAL_ITEMS,
  className = "",
}: SocialLinksProps) {
  const { locale } = useLocale();
  const isPolish = locale === "pl";

  return (
    <ul
      aria-label={isPolish ? "Media społecznościowe" : "Social media"}
      className={`flex items-center gap-2 ${className}`}
    >
      {items.map((item) => {
        const isEmail = item.href.startsWith("mailto:");
        const hasDestination = item.href.length > 0;
        const accessibleLabel = isEmail
          ? item.label
          : isPolish
            ? `${item.label} (otwiera się w nowej karcie)`
            : `${item.label} (opens in a new tab)`;
        const icon = <SocialIcon name={item.icon} />;

        return (
          <li key={item.id} className="flex items-center justify-center">
            {hasDestination ? (
              <a
                href={item.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                aria-label={accessibleLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
              >
                {icon}
              </a>
            ) : (
              <span
                aria-label={isPolish ? `${item.label}, link nieustawiony` : `${item.label}, link not configured`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#172638]/12 bg-[#F4F7FB]/70 text-[#172638]/60"
                role="img"
              >
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
