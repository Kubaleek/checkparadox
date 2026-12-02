type PortraitFrameProps = Readonly<{ accent: string }>;

export function PortraitFrame({ accent }: PortraitFrameProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 440" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
      <path d="M0 0h360v440H0z" stroke="#1E3A5F" strokeWidth="3" />
      <path d="M12 12h336v416H12z" stroke="#E87524" strokeOpacity=".8" strokeWidth="1.5" />
      <path d="M0 78h18M9 69v18M342 362h18m-9-9v18" stroke={accent} strokeWidth="2" />
      <path d="M22 420h70m176 0h70" stroke="#F4F7FB" strokeWidth="2" />
      <circle cx="328" cy="32" r="5" fill="#E87524" stroke="#F4F7FB" strokeWidth="2" />
      <path d="m19 19 10 10m-10 0 10-10M331 411l10 10m-10 0 10-10" stroke="#F4F7FB" strokeOpacity=".85" strokeWidth="1.5" />
    </svg>
  );
}
