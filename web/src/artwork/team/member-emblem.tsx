type MemberEmblemProps = Readonly<{ index: number }>;

export function MemberEmblem({ index }: MemberEmblemProps) {
  const color = index % 2 === 0 ? "#1E3A5F" : "#E87524";
  return (
    <svg aria-hidden="true" viewBox="0 0 56 56" className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" fill="none">
      {index % 4 === 0 && <><path d="m28 2 6.5 17.5L52 12 42.5 29 55 34 36 36l2 18-12-14L12 52l5-18L2 28l17-7L12 5l16 11V2Z" fill={color} /><circle cx="28" cy="28" r="5" fill="#F4F7FB" /></>}
      {index % 4 === 1 && <><path d="m28 3 22 12.5v25L28 53 6 40.5v-25L28 3Z" stroke={color} strokeWidth="3" /><path d="m28 10 16 9v18l-16 9-16-9V19l16-9Z" fill={color} fillOpacity=".14" /><path d="m18 28 7 7 14-16" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>}
      {index % 4 === 2 && <><circle cx="28" cy="28" r="23" stroke={color} strokeWidth="3" /><circle cx="28" cy="28" r="15" stroke={color} strokeOpacity=".5" strokeWidth="1.5" /><path d="m28 12 4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill={color} /></>}
      {index % 4 === 3 && <><path d="M8 8h40v40H8z" fill={color} /><path d="M15 15h26v26H15z" stroke="#F4F7FB" strokeWidth="1.5" /><path d="m19 29 6 6 13-15" stroke="#F4F7FB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>}
    </svg>
  );
}
