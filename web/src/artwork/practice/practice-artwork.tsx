import type { PracticeStage } from "@/content/practice-section";

type PracticeArtworkProps = Readonly<{ stage: PracticeStage }>;

const ROUTES = [
  "M84 298C186 298 196 158 306 158",
  "M306 158C405 158 397 350 500 350C603 350 595 158 694 158",
  "M694 158C804 158 814 298 916 298",
] as const;

const NODES = [
  { x: 84, y: 298 },
  { x: 306, y: 158 },
  { x: 694, y: 158 },
  { x: 916, y: 298 },
] as const;

export function PracticeArtwork({ stage }: PracticeArtworkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern id="practice-dots" width="25" height="25" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#1E3A5F" fillOpacity=".2" />
        </pattern>
        <linearGradient id="practice-ribbon" x1="84" y1="280" x2="916" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E87524" />
          <stop offset=".5" stopColor="#C7661E" />
          <stop offset="1" stopColor="#1E3A5F" />
        </linearGradient>
        <filter id="practice-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
      </defs>

      <rect x="3" y="3" width="994" height="554" rx="30" fill="#EAF0F6" />
      <rect x="3" y="3" width="994" height="554" rx="30" fill="url(#practice-dots)" />
      <path d="M84 298C186 298 196 158 306 158C405 158 397 350 500 350C603 350 595 158 694 158C804 158 814 298 916 298" fill="none" stroke="#1E3A5F" strokeOpacity=".16" strokeWidth="18" strokeLinecap="round" />
      {ROUTES.map((path, index) => (
        <path
          key={path}
          d={path}
          fill="none"
          stroke={index === 1 ? "#1E3A5F" : "url(#practice-ribbon)"}
          strokeWidth={stage === index ? 10 : 5}
          strokeLinecap="round"
          strokeOpacity={stage === index ? 1 : 0.48}
          className="transition-all duration-500 motion-reduce:transition-none"
        />
      ))}

      <path d="M182 231L204 218L226 231V257L204 270L182 257V231Z" fill="#F4F7FB" stroke="#E87524" strokeWidth="2.5" />
      <path d="M194 244H214M204 234V254" stroke="#E87524" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M774 231L796 218L818 231V257L796 270L774 257V231Z" fill="#F4F7FB" stroke="#1E3A5F" strokeWidth="2.5" />
      <circle cx="796" cy="244" r="6" stroke="#1E3A5F" strokeWidth="2.5" />
      <path d="M442 441L464 428L486 441V467L464 480L442 467V441Z" fill="#F4F7FB" stroke="#E87524" strokeWidth="2.5" />
      <path d="M453 453L461 461L476 445" stroke="#E87524" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M64 83L84 71L104 83V107L84 119L64 107V83Z" fill="#E87524" fillOpacity=".1" stroke="#E87524" strokeOpacity=".7" strokeWidth="2" />
      <path d="M896 83L916 71L936 83V107L916 119L896 107V83Z" fill="#1E3A5F" fillOpacity=".1" stroke="#1E3A5F" strokeOpacity=".7" strokeWidth="2" />
      <path d="M64 443L84 431L104 443V467L84 479L64 467V443Z" fill="#1E3A5F" fillOpacity=".1" stroke="#1E3A5F" strokeOpacity=".7" strokeWidth="2" />
      <path d="M896 443L916 431L936 443V467L916 479L896 467V443Z" fill="#E87524" fillOpacity=".1" stroke="#E87524" strokeOpacity=".7" strokeWidth="2" />

      {NODES.map((point, index) => {
        const active =
          (stage === 0 && index === 0) ||
          (stage === 1 && (index === 1 || index === 2)) ||
          (stage === 2 && index === 3);

        return (
          <g key={`${point.x}-${point.y}`} className="transition-opacity duration-300 motion-reduce:transition-none" opacity={active ? 1 : 0.68}>
            {active ? <circle cx={point.x} cy={point.y} r="31" fill="#E87524" fillOpacity=".3" filter="url(#practice-glow)" /> : null}
            <circle cx={point.x} cy={point.y} r={active ? 23 : 17} fill={active ? "#E87524" : "#F4F7FB"} stroke={active ? "#A84D12" : "#1E3A5F"} strokeWidth="3" />
            <circle cx={point.x} cy={point.y} r="7" fill={active ? "#F4F7FB" : "#1E3A5F"} />
          </g>
        );
      })}
      <path d="M54 520H946" stroke="#1E3A5F" strokeOpacity=".17" strokeWidth="2" />
      <path d="M54 535H946" stroke="url(#practice-ribbon)" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
