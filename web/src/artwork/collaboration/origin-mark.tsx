import Image from "next/image";

type OriginMarkProps = Readonly<{ logoSrc?: string }>;

export function OriginMark({ logoSrc }: OriginMarkProps) {
  return (
    <div className="flex min-h-16 w-full min-w-0 items-center justify-center">
      {logoSrc ? (
          <Image src={logoSrc} alt="Zwolnieni z Teorii" width={380} height={160} unoptimized className="max-h-20 w-auto max-w-full object-contain sm:max-h-24" />
        ) : (
          <svg role="img" aria-label="Zwolnieni z Teorii" viewBox="0 0 300 120" className="h-auto w-full max-w-[280px]" fill="none">
            <path d="m40 60 27-27 27 27-27 27-27-27Z" fill="#1E3A5F" />
            <path d="m56 60 11-11 11 11-11 11-11-11Z" fill="#F4F7FB" />
            <path d="M108 38h150M108 60h126M108 82h150" stroke="#1E3A5F" strokeWidth="7" strokeLinecap="square" />
            <path d="M242 38h16M218 60h16M242 82h16" stroke="#E87524" strokeWidth="7" />
          </svg>
        )}
    </div>
  );
}
