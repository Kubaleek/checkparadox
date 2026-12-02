import type { CollaborationCategory } from "@/content/collaboration";

type CategoryMarkProps = Readonly<{ category: CollaborationCategory }>;

export function CategoryMark({ category }: CategoryMarkProps) {
  const color = category.color === "green" ? "#1E3A5F" : "#E87524";
  return (
    <svg aria-hidden="true" viewBox="0 0 76 76" className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" fill="none">
      <path d="m38 3 31 18v34L38 73 7 55V21L38 3Z" stroke={color} strokeWidth="2" />
      <path d="m38 12 23 13v26L38 64 15 51V25l23-13Z" stroke={color} strokeOpacity=".4" />
      <path d="m38 21 15 8v18l-15 9-15-9V29l15-8Z" fill={color} fillOpacity=".12" />
      <text x="38" y="43" textAnchor="middle" fill={color} fontFamily="monospace" fontSize="12" fontWeight="700">{category.number}</text>
    </svg>
  );
}
