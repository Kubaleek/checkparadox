import type { HowWeWorkGoal } from "@/content/how-we-work";

type FieldMapProps = Readonly<{
  goals: readonly HowWeWorkGoal[];
  desktopLabels: readonly [string, string, string];
  mobileLabels: readonly [string, string, string];
}>;

export function FieldMap({ goals, desktopLabels, mobileLabels }: FieldMapProps) {
  const accessibleLabel = goals.map((goal) => `${goal.number}, ${goal.title}: ${goal.detail}`).join(". ");

  return (
    <>
      <svg role="img" aria-label={accessibleLabel} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet" className="hidden h-full w-full sm:block">
        <defs>
          <linearGradient id="scene-ink-desktop" x1="110" y1="110" x2="1090" y2="470" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E87524" />
            <stop offset=".52" stopColor="#EFA75E" />
            <stop offset="1" stopColor="#1E3A5F" />
          </linearGradient>
          <pattern id="scene-speckle-desktop" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#1E3A5F" fillOpacity=".14" />
          </pattern>
        </defs>
        <rect width="1200" height="560" fill="url(#scene-speckle-desktop)" fillOpacity=".5" />

        <path d="M366 258C406 258 430 300 477 300" fill="none" stroke="#1E3A5F" strokeOpacity=".42" strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />
        <circle cx="366" cy="258" r="4" fill="#E87524" />
        <circle cx="477" cy="300" r="4" fill="#1E3A5F" />
        <path d="M677 302C748 302 783 228 858 228" fill="none" stroke="url(#scene-ink-desktop)" strokeOpacity=".48" strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />
        <circle cx="677" cy="302" r="4" fill="#1E3A5F" />
        <circle cx="858" cy="228" r="4" fill="#E87524" />

        <g transform="translate(122 98)">
          <path d="M10 74L122 18L234 74V252H10V74Z" fill="#E87524" fillOpacity=".07" stroke="#E87524" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 252V98L122 58L202 98V252" fill="none" stroke="#E87524" strokeOpacity=".72" strokeWidth="3" />
          <path d="M88 252V176H156V252M60 121H82M162 121H184M60 145H82M162 145H184" fill="none" stroke="#1E3A5F" strokeOpacity=".72" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M86 52L122 33L158 52" fill="none" stroke="#E87524" strokeWidth="4" strokeLinecap="round" />
          <text x="14" y="294" fill="#E87524" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">{desktopLabels[0]}</text>
        </g>

        <g transform="translate(457 210)">
          <path d="M20 100C20 45 65 8 120 8C175 8 220 45 220 100C220 155 175 192 120 192C65 192 20 155 20 100Z" fill="#1E3A5F" fillOpacity=".08" stroke="#1E3A5F" strokeOpacity=".68" strokeWidth="3" />
          <path d="M47 112C61 80 84 68 104 91C123 112 142 115 163 80C176 58 194 58 207 70" fill="none" stroke="url(#scene-ink-desktop)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="76" cy="61" r="17" fill="#E87524" />
          <circle cx="121" cy="48" r="17" fill="#1E3A5F" />
          <circle cx="166" cy="61" r="17" fill="#E87524" />
          <path d="M50 142C53 112 97 107 104 142M96 137C100 105 143 105 147 137M138 142C145 109 188 112 192 142" fill="none" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
          <text x="29" y="239" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">{desktopLabels[1]}</text>
        </g>

        <g transform="translate(836 90)">
          <path d="M48 60C83 20 149 16 190 55C232 96 218 155 177 188C137 221 78 211 49 178C22 147 22 91 48 60Z" fill="#1E3A5F" fillOpacity=".06" stroke="#1E3A5F" strokeOpacity=".7" strokeWidth="3" />
          <path d="M39 112H209M128 28C89 70 89 157 128 205M128 28C167 70 167 157 128 205" fill="none" stroke="#1E3A5F" strokeOpacity=".55" strokeWidth="2.5" />
          <path d="M54 73C97 97 158 97 200 73M54 151C97 128 158 128 200 151" fill="none" stroke="#E87524" strokeOpacity=".76" strokeWidth="3" />
          <path d="M22 52L48 37L74 52V82L48 97L22 82V52Z" fill="#F4F7FB" stroke="#E87524" strokeWidth="2.5" />
          <text x="28" y="261" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">{desktopLabels[2]}</text>
        </g>
      </svg>

      <svg role="img" aria-label={accessibleLabel} viewBox="0 0 360 960" className="h-auto w-full sm:hidden">
        <defs>
          <linearGradient id="scene-ink-mobile" x1="58" y1="95" x2="298" y2="845" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E87524" />
            <stop offset="1" stopColor="#1E3A5F" />
          </linearGradient>
          <pattern id="scene-speckle-mobile" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#1E3A5F" fillOpacity=".16" />
          </pattern>
        </defs>
        <rect width="360" height="960" fill="url(#scene-speckle-mobile)" fillOpacity=".52" />

        <path d="M180 254C152 287 152 323 180 358" fill="none" stroke="#E87524" strokeOpacity=".48" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" />
        <circle cx="180" cy="254" r="4" fill="#E87524" />
        <circle cx="180" cy="358" r="4" fill="#1E3A5F" />
        <path d="M180 541C210 580 219 627 201 683" fill="none" stroke="#1E3A5F" strokeOpacity=".48" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" />
        <circle cx="180" cy="541" r="4" fill="#1E3A5F" />
        <circle cx="201" cy="683" r="4" fill="#E87524" />
        <g transform="translate(77 42) scale(.72)">
          <path d="M10 74L122 18L234 74V252H10V74Z" fill="#E87524" fillOpacity=".07" stroke="#E87524" strokeWidth="4" strokeLinejoin="round" />
          <path d="M42 252V98L122 58L202 98V252M88 252V176H156V252M60 121H82M162 121H184M60 145H82M162 145H184" fill="none" stroke="#1E3A5F" strokeOpacity=".76" strokeWidth="4" strokeLinejoin="round" />
          <text x="14" y="294" fill="#E87524" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">{mobileLabels[0]}</text>
        </g>
        <g transform="translate(92 354) scale(.76)">
          <path d="M20 100C20 45 65 8 120 8C175 8 220 45 220 100C220 155 175 192 120 192C65 192 20 155 20 100Z" fill="#1E3A5F" fillOpacity=".08" stroke="#1E3A5F" strokeOpacity=".72" strokeWidth="4" />
          <circle cx="76" cy="61" r="17" fill="#E87524" /><circle cx="121" cy="48" r="17" fill="#1E3A5F" /><circle cx="166" cy="61" r="17" fill="#E87524" />
          <path d="M47 112C61 80 84 68 104 91C123 112 142 115 163 80C176 58 194 58 207 70M50 142C53 112 97 107 104 142M96 137C100 105 143 105 147 137M138 142C145 109 188 112 192 142" fill="none" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
          <text x="29" y="239" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">{mobileLabels[1]}</text>
        </g>
        <g transform="translate(88 676) scale(.76)">
          <path d="M48 60C83 20 149 16 190 55C232 96 218 155 177 188C137 221 78 211 49 178C22 147 22 91 48 60Z" fill="#1E3A5F" fillOpacity=".06" stroke="#1E3A5F" strokeWidth="4" />
          <path d="M39 112H209M128 28C89 70 89 157 128 205M128 28C167 70 167 157 128 205M54 73C97 97 158 97 200 73M54 151C97 128 158 128 200 151" fill="none" stroke="#1E3A5F" strokeOpacity=".7" strokeWidth="3" />
          <text x="28" y="261" fill="#1E3A5F" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700" letterSpacing="1">{mobileLabels[2]}</text>
        </g>
      </svg>
    </>
  );
}
