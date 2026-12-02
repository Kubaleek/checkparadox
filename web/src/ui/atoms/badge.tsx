import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & Readonly<{
  variant?: "default" | "outline";
}>;

export function Badge({
  className = "",
  variant = "default",
  ...props
}: BadgeProps) {
  const variantClass =
    variant === "outline"
      ? "border border-[#E87524]/30 bg-[#E87524]/[0.06] text-[#A84D12]"
      : "border border-transparent bg-[#1E3A5F]/[0.08] text-[#1E3A5F]";

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold tracking-[0.06em] ${variantClass} ${className}`}
      {...props}
    />
  );
}
