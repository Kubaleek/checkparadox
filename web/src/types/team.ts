export type TeamSocialKind = "instagram" | "linkedin" | "facebook" | "email";

export type TeamSocialLink = Readonly<{
  kind: TeamSocialKind;
  href: string;
}>;

export type TeamMember = Readonly<{
  name: string;
  role?: string;
  city?: string;
  photoSrc?: string;
  socialLinks?: readonly TeamSocialLink[];
}>;
