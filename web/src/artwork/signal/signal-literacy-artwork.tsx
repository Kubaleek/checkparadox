import type { Locale } from "@/lib/LocaleProvider";

export function SignalPathArtwork({ locale }: Readonly<{ locale: Locale }>) {
  const label = locale === "pl"
    ? "Schemat przepływu: emocjonalny haczyk, sieć, dopracowana forma, ludzki skrót"
    : "Signal flow: emotional hook, network, polished presentation, human shortcut";

  return (
    <svg role="img" aria-label={label} viewBox="0 0 1000 300" className="h-auto w-full" fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="signal-gradient" x1="105" y1="142" x2="895" y2="142" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E87524" />
          <stop offset=".45" stopColor="#426B99" />
          <stop offset="1" stopColor="#1E3A5F" />
        </linearGradient>
        <filter id="signal-shadow" x="0" y="0" width="1000" height="300" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <path d="M95 145H900" stroke="#C8D4E2" strokeWidth="3" strokeDasharray="4 12" />
      <path d="M95 145C190 145 177 77 278 77S365 145 460 145s90-67 185-67 91 67 185 67" stroke="url(#signal-gradient)" strokeWidth="6" strokeLinecap="round" />
      <path d="M95 145c95 0 82 68 183 68s87-68 182-68 90 68 185 68 91-68 185-68" stroke="#C8D4E2" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="95" cy="146" rx="56" ry="42" fill="#E87524" fillOpacity=".12" filter="url(#signal-shadow)" />
      <circle cx="95" cy="145" r="42" fill="#FAEADB" stroke="#E87524" strokeWidth="2" />
      <path d="m78 147 13-21 6 15 14-2-17 26-3-16z" fill="#E87524" />
      <circle cx="278" cy="77" r="35" fill="white" stroke="#C8D4E2" strokeWidth="2" />
      <path d="m263 66 12 9m6 0 12-9m-16 14-15 10m21-10 12 10" stroke="#426B99" strokeWidth="5" strokeLinecap="round" />
      <circle cx="460" cy="145" r="43" fill="#F4F7FB" stroke="#426B99" strokeWidth="2" />
      <rect x="438" y="124" width="44" height="42" rx="8" fill="white" stroke="#C8D4E2" strokeWidth="2" />
      <path d="M446 137h27m-27 9h20m-20 9h13" stroke="#426B99" strokeWidth="3" strokeLinecap="round" />
      <path d="m476 156 5 5 8-10" stroke="#E87524" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="645" cy="77" r="35" fill="white" stroke="#C8D4E2" strokeWidth="2" />
      <path d="m645 54 7 15 17 2-12 11 3 17-15-8-15 8 3-17-12-11 17-2z" fill="#FAEADB" stroke="#E87524" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="830" cy="145" r="54" fill="#1E3A5F" />
      <circle cx="830" cy="145" r="37" fill="#426B99" />
      <path d="M812 141c4-5 10-8 18-8s14 3 18 8m-36 10c4-5 10-8 18-8s14 3 18 8" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <path d="M880 115h42m-22-22v44" stroke="#E87524" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SpeedArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 78" className="h-20 w-full" fill="none">
      <path d="M20 55a40 40 0 1 1 80 0" stroke="#C8D4E2" strokeWidth="7" strokeLinecap="round" />
      <path d="M20 55a40 40 0 0 1 27-38" stroke="#E87524" strokeWidth="7" strokeLinecap="round" />
      <path d="m60 52 22-23" stroke="#93400A" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 20h18M8 31h13M90 12l6-6" stroke="#426B99" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function NetworkArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 78" className="h-20 w-full" fill="none">
      <path d="m22 39 27-22 25 17 25-19M22 39l27 22 25-27 25 20" stroke="#C8D4E2" strokeWidth="3" />
      <rect x="14" y="31" width="16" height="16" rx="4" fill="#FAEADB" stroke="#E87524" strokeWidth="3" />
      <rect x="42" y="10" width="14" height="14" rx="4" fill="white" stroke="#426B99" strokeWidth="3" />
      <rect x="42" y="54" width="14" height="14" rx="4" fill="white" stroke="#426B99" strokeWidth="3" />
      <rect x="66" y="26" width="16" height="16" rx="4" fill="#1E3A5F" />
      <rect x="92" y="8" width="14" height="14" rx="4" fill="white" stroke="#426B99" strokeWidth="3" />
      <rect x="92" y="44" width="14" height="14" rx="4" fill="white" stroke="#426B99" strokeWidth="3" />
      <path d="M88 65h22" stroke="#B42318" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 5" />
    </svg>
  );
}

export function SyntheticArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 78" className="h-20 w-full" fill="none">
      <rect x="28" y="10" width="64" height="58" rx="10" fill="white" stroke="#C8D4E2" strokeWidth="2" />
      <path d="M40 26h38M40 36h29M40 46h20" stroke="#426B99" strokeWidth="4" strokeLinecap="round" />
      <path d="m76 53 5 5 10-12" stroke="#E87524" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 20h8m70 37h8M20 57l5-5m72-31 5-5" stroke="#E87524" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
