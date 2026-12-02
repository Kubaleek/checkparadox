import type { Locale } from "@/lib/LocaleProvider";
import type { TeamMember } from "@/types/team";

const EMPTY_SOCIAL_LINKS: TeamMember["socialLinks"] = [
  { kind: "linkedin", href: "" },
  { kind: "facebook", href: "" },
  { kind: "instagram", href: "" },
];

export const DEFAULT_TEAM_MEMBERS: Record<Locale, readonly TeamMember[]> = {
  pl: [
    {
      name: "Kuba Król",
      role: "Programista, IT",
      city: "Łódź",
      photoSrc: "/assets/kuba-krol.png",
      socialLinks: [
        { kind: "linkedin", href: "https://www.linkedin.com/in/kubakrol/" },
        { kind: "facebook", href: "https://www.facebook.com/kuba.krol.79219" },
        { kind: "instagram", href: "https://www.instagram.com/kuba.leek_pv/" },
      ],
    },
    {
      name: "Paweł J. Kubica",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
    {
      name: "Julia Jargielo",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
    {
      name: "Zofia Wyciszkiewicz",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
  ],
  en: [
    {
      name: "Kuba Król",
      role: "IT developer",
      city: "Łódź",
      photoSrc: "/assets/kuba-krol.png",
      socialLinks: [
        { kind: "linkedin", href: "https://www.linkedin.com/in/kubakrol/" },
        { kind: "facebook", href: "https://www.facebook.com/kuba.krol.79219" },
        { kind: "instagram", href: "https://www.instagram.com/kuba.leek_pv/" },
      ],
    },
    {
      name: "Paweł J. Kubica",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
    {
      name: "Julia Jargielo",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
    {
      name: "Zofia Wyciszkiewicz",
      role: "Lorem",
      city: "Lorem",
      socialLinks: EMPTY_SOCIAL_LINKS,
    },
  ],
};
