import Image from "next/image";

type OriginMarkProps = Readonly<{ logoSrc?: string }>;

export function OriginMark({ logoSrc }: OriginMarkProps) {
  return (
    <div className="relative flex min-h-[165px] w-full items-center justify-center px-8 py-8 sm:min-h-[190px]">
      <svg aria-hidden="true" viewBox="0 0 440 220" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
        <path d="M2 42V2h57M438 42V2h-57M2 178v40h57m379-40v40h-57" stroke="#1E3A5F" strokeWidth="2" />
        <path d="M16 54V16h50m358 38V16h-50M16 166v38h50m358-38v38h-50" stroke="#E87524" strokeOpacity=".78" strokeWidth="1.3" />
        <circle cx="220" cy="16" r="4" fill="#E87524" />
      </svg>
      <div className="relative z-10 flex min-h-24 w-full items-center justify-center bg-transparent px-3 py-4 sm:min-h-28">
        {logoSrc ? (
          <Image src={logoSrc} alt="Zwolnieni z Teorii" width={380} height={160} unoptimized className="max-h-[92px] w-auto max-w-full bg-transparent object-contain sm:max-h-[112px]" />
        ) : (
          <svg role="img" aria-label="Zwolnieni z Teorii" viewBox="0 0 300 120" className="h-auto w-full max-w-[280px]" fill="none">
            <path d="m40 60 27-27 27 27-27 27-27-27Z" fill="#1E3A5F" />
            <path d="m56 60 11-11 11 11-11 11-11-11Z" fill="#F4F7FB" />
            <path d="M108 38h150M108 60h126M108 82h150" stroke="#1E3A5F" strokeWidth="7" strokeLinecap="square" />
            <path d="M242 38h16M218 60h16M242 82h16" stroke="#E87524" strokeWidth="7" />
          </svg>
        )}
      </div>
    </div>
  );
}
