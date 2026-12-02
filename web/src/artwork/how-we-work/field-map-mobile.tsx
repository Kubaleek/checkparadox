import type { HowWeWorkGoal } from "@/content/how-we-work";

export function FieldMapMobile({ goals }: Readonly<{ goals: readonly [HowWeWorkGoal, HowWeWorkGoal, HowWeWorkGoal] }>) {
  const accessibleLabel = goals.map((goal) => `${goal.number}, ${goal.title}: ${goal.detail}`).join(". ");
  return (
    <svg role="img" aria-label={accessibleLabel} viewBox="0 0 360 960" className="h-auto w-full sm:hidden">
      <defs>
        <linearGradient id="scene-ink-mobile" x1="58" y1="95" x2="298" y2="845" gradientUnits="userSpaceOnUse"><stop stopColor="#E87524" /><stop offset="1" stopColor="#1E3A5F" /></linearGradient>
        <pattern id="scene-speckle-mobile" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1E3A5F" fillOpacity=".16" /></pattern>
      </defs>
      <rect width="360" height="960" fill="url(#scene-speckle-mobile)" fillOpacity=".52" />
      <path d="M180 254C152 287 152 323 180 358" fill="none" stroke="#E87524" strokeOpacity=".48" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" /><circle cx="180" cy="254" r="4" fill="#E87524" /><circle cx="180" cy="358" r="4" fill="#1E3A5F" />
      <path d="M180 541C210 580 219 627 201 683" fill="none" stroke="#1E3A5F" strokeOpacity=".48" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" /><circle cx="180" cy="541" r="4" fill="#1E3A5F" /><circle cx="201" cy="683" r="4" fill="#E87524" />
      <g transform="translate(77 42) scale(.72)"><path d="M10 74L122 18L234 74V252H10V74Z" fill="#E87524" fillOpacity=".07" stroke="#E87524" strokeWidth="4" strokeLinejoin="round" /><path d="M42 252V98L122 58L202 98V252M88 252V176H156V252M60 121H82M162 121H184M60 145H82M162 145H184" fill="none" stroke="#1E3A5F" strokeOpacity=".76" strokeWidth="4" strokeLinejoin="round" /><text x="14" y="294" fill="#E87524" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">01 / LEARN</text></g>
      <g transform="translate(92 354) scale(.76)"><path d="M20 100C20 45 65 8 120 8C175 8 220 45 220 100C220 155 175 192 120 192C65 192 20 155 20 100Z" fill="#1E3A5F" fillOpacity=".08" stroke="#1E3A5F" strokeOpacity=".72" strokeWidth="4" /><circle cx="76" cy="61" r="17" fill="#E87524" /><circle cx="121" cy="48" r="17" fill="#1E3A5F" /><circle cx="166" cy="61" r="17" fill="#E87524" /><path d="M47 112C61 80 84 68 104 91C123 112 142 115 163 80C176 58 194 58 207 70M50 142C53 112 97 107 104 142M96 137C100 105 143 105 147 137M138 142C145 109 188 112 192 142" fill="none" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" /><text x="29" y="239" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">02 / TOGETHER</text></g>
      <g transform="translate(88 676) scale(.76)"><path d="M48 60C83 20 149 16 190 55C232 96 218 155 177 188C137 221 78 211 49 178C22 147 22 91 48 60Z" fill="#1E3A5F" fillOpacity=".06" stroke="#1E3A5F" strokeWidth="4" /><path d="M39 112H209M128 28C89 70 89 157 128 205M128 28C167 70 167 157 128 205M54 73C97 97 158 97 200 73M54 151C97 128 158 128 200 151" fill="none" stroke="#1E3A5F" strokeOpacity=".7" strokeWidth="3" /><text x="28" y="261" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">03 / BEYOND</text></g>
    </svg>
  );
}
