import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ParagraphProps = HTMLAttributes<HTMLParagraphElement> & Readonly<{ 
  tone?: "default" | "muted" | "accent";
  size?: "sm" | "base" | "lg";
  measure?: "narrow" | "normal" | "wide";
}>;

const TONES = {
  default: "text-[#172638]",
  muted: "text-[#526174]",
  accent: "text-[#1E3A5F]",
} as const;
const SIZES = {
  sm: "text-sm leading-relaxed",
  base: "text-base leading-relaxed sm:text-lg",
  lg: "text-lg leading-relaxed sm:text-xl",
} as const;
const MEASURES = {
  narrow: "max-w-prose",
  normal: "max-w-3xl",
  wide: "max-w-5xl",
} as const;

export function Paragraph({
  tone = "muted",
  size = "base",
  measure = "normal",
  className,
  ...props
}: ParagraphProps) {
  return <p className={cn(TONES[tone], SIZES[size], MEASURES[measure], className)} {...props} />;
}
