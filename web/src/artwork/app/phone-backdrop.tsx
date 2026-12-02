export function PhoneBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 700 700" className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[min(92vw,590px)] -translate-x-1/2 -translate-y-1/2" fill="none">
      <defs>
        <linearGradient id="paradox-app-disc" x1="130" y1="120" x2="580" y2="600" gradientUnits="userSpaceOnUse"><stop stopColor="#1E3A5F" /><stop offset=".61" stopColor="#1E3A5F" /><stop offset=".615" stopColor="#E87524" /><stop offset="1" stopColor="#E87524" /></linearGradient>
        <pattern id="paradox-app-disc-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#F4F7FB" fillOpacity=".28" /></pattern>
      </defs>
      <circle cx="350" cy="350" r="245" fill="url(#paradox-app-disc)" />
      <circle cx="350" cy="350" r="220" fill="url(#paradox-app-disc-dots)" opacity=".42" />
      <circle cx="350" cy="350" r="268" stroke="#1E3A5F" strokeOpacity=".34" strokeWidth="1.5" />
      <circle cx="350" cy="350" r="293" stroke="#E87524" strokeOpacity=".48" strokeWidth="2" strokeDasharray="2 10" />
      <circle cx="350" cy="350" r="322" stroke="#1E3A5F" strokeOpacity=".2" strokeWidth="1" />
      <path d="M350 28a322 322 0 0 1 318 267M350 672A322 322 0 0 1 32 405" stroke="#E87524" strokeOpacity=".55" strokeWidth="2" />
      <path d="M350 53v30m0-30-7 10m7-10 7 10M350 647v-30m0 30-7-10m7 10 7-10" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 350h43m510 0h43M350 52v43m0 510v43" stroke="#1E3A5F" strokeOpacity=".5" strokeWidth="1.5" />
      <path d="m122 122 18 18m420 420 18 18m0-456-18 18M140 560l-18 18" stroke="#E87524" strokeOpacity=".72" strokeWidth="2" />
      <circle cx="350" cy="28" r="5" fill="#E87524" /><circle cx="672" cy="350" r="5" fill="#1E3A5F" /><circle cx="350" cy="672" r="5" fill="#E87524" /><circle cx="28" cy="350" r="5" fill="#1E3A5F" />
    </svg>
  );
}
