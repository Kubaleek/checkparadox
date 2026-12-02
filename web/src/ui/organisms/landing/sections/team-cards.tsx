"use client";

import Image from "next/image";
import { MemberEmblem, PortraitFrame, SocialIcon } from "@/artwork/team";
import type { TeamMember } from "@/types/team";
import type { TeamCopy } from "@/content/team";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toLocaleUpperCase();
}

function TeamCard({ member, index, copy }: Readonly<{ member: TeamMember; index: number; copy: TeamCopy }>) {
  const accent = index % 2 === 0 ? "#1E3A5F" : "#E87524";
  const photoSrc = member.photoSrc?.trim();
  const socialLinks = member.socialLinks ?? [];

  return (
    <article className={`group editorial-interactive flex h-full min-w-0 flex-col border border-transparent border-b-[#1E3A5F]/20 transition-colors hover:border-b-[#1E3A5F]/35 focus-within:border-[#E87524]/50 lg:border-r ${index % 2 === 1 ? "lg:pt-8" : "lg:pb-8"}`}>
      <div className="relative aspect-[0.82] w-full shrink-0 overflow-hidden border-x border-t border-[#F4F7FB] bg-[#F2EFE8]">
        {photoSrc ? (
          <Image
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            src={photoSrc}
            alt={`${copy.memberLabel}: ${member.name}`}
            className="object-cover object-center grayscale motion-safe:transition-[filter,transform] motion-safe:duration-500 motion-safe:group-hover:grayscale-0"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#F4F7FB_0%,#ECE8DE_100%)]">
            <div className="absolute inset-5 border border-[#1E3A5F]/15" />
            <div className="absolute inset-8 border border-[#E87524]/15" />
            <span className="font-heading text-7xl font-light tracking-[-.08em] text-[#1E3A5F]/65 sm:text-8xl">{getInitials(member.name)}</span>
            <span className="absolute right-7 top-7 size-2 rounded-full bg-[#E87524]/70" />
            <span className="absolute bottom-7 left-7 size-2 rounded-full bg-[#1E3A5F]/50" />
          </div>
        )}
        <PortraitFrame accent={accent} />
        <span aria-hidden="true" className="absolute bottom-0 left-0 z-10 bg-[#F4F7FB] px-3 py-1.5 font-mono text-xs font-bold tracking-[.16em] text-[#1E3A5F]">PARADOX / {String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="grid min-h-36 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start gap-3  px-4 py-5 sm:gap-4 sm:px-5">
        <div className="pt-0.5"><MemberEmblem index={index} /></div>
        <div className="flex min-h-32 min-w-0 flex-col items-start">
          <h3 className="wrap-break-word text-lg font-bold leading-tight tracking-tight text-[#172638]">{member.name}</h3>
          {member.role && <p className="mt-2 text-sm leading-5 text-[#172638]/80">{member.role}</p>}
          {member.city && <p className="mt-2 text-xs font-medium tracking-wide text-[#1E3A5F]">{copy.cityLabel}: {member.city}</p>}
          <div className="mt-auto flex min-h-10 items-end pt-4">
            {socialLinks.length > 0 && (
              <nav aria-label={`${member.name}, ${copy.memberLabel}`} className="flex gap-2">
                {socialLinks.map((link) => {
                  const accessibleName = `${member.name}, ${copy.socialLabels[link.kind]}`;
                  const icon = <SocialIcon kind={link.kind} />;
                  const className = "editorial-interactive inline-flex size-10 items-center justify-center rounded-full border border-[#1E3A5F]/30 text-[#1E3A5F] transition-colors hover:bg-[#1E3A5F] hover:text-white focus-visible:outline focus-visible:outline-offset-3 focus-visible:outline-[#E87524] motion-reduce:transition-none";

                  return link.href.trim() ? (
                    <a
                      key={link.kind}
                      href={link.href}
                      aria-label={accessibleName}
                      target={link.kind === "email" ? undefined : "_blank"}
                      rel={link.kind === "email" ? undefined : "noopener noreferrer"}
                      className={className}
                    >
                      {icon}
                    </a>
                  ) : (
                    <span key={link.kind} aria-label={`${accessibleName}, ${copy.linkComingSoon}`} className={`${className} cursor-default opacity-60`} role="img">
                      {icon}
                    </span>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TeamCards({ members, copy }: Readonly<{ members: readonly TeamMember[]; copy: TeamCopy }>) {
  return (
    <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-y-12 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-10 lg:grid-cols-4 xl:grid-cols-4 xl:gap-x-12">
      {members.map((member, index) => <TeamCard key={`${member.name}-${index}`} member={member} index={index} copy={copy} />)}
    </div>
  );
}
