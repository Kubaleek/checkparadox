import type { AppFeature } from "@/content/app-section";

type BadgeIconProps = Readonly<{ icon: AppFeature["icon"]; color: string }>;

export function BadgeIcon({ icon, color }: BadgeIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10 shrink-0" fill="none">
      <path d="m24 2 19 11v22L24 46 5 35V13L24 2Z" fill={color} fillOpacity=".1" stroke={color} strokeWidth="1.8" />
      <path d="m24 7 15 8.5v17L24 41l-15-8.5v-17L24 7Z" stroke={color} strokeOpacity=".35" />
      {icon === "check" && <path d="m14 24 7 7 14-15" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />}
      {icon === "source" && <><circle cx="24" cy="24" r="4" fill={color} /><circle cx="24" cy="12" r="3" stroke={color} strokeWidth="2" /><circle cx="13" cy="32" r="3" stroke={color} strokeWidth="2" /><circle cx="35" cy="32" r="3" stroke={color} strokeWidth="2" /><path d="m24 16v4m-7 10 4-3m10 3-4-3" stroke={color} strokeWidth="2" /></>}
      {icon === "signal" && <><path d="M12 29c3-4 7-6 12-6s9 2 12 6M17 34c2-2 4-3 7-3s5 1 7 3" stroke={color} strokeWidth="2.5" strokeLinecap="round" /><circle cx="24" cy="38" r="2" fill={color} /><path d="M24 10v6m-3-3h6" stroke={color} strokeWidth="2" strokeLinecap="round" /></>}
      {icon === "choice" && <><path d="M13 17h18a5 5 0 0 1 0 10H18a5 5 0 0 0 0 10h17" stroke={color} strokeWidth="2.7" strokeLinecap="round" /><path d="m29 32 6 5-6 5" stroke={color} strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" /></>}
    </svg>
  );
}
