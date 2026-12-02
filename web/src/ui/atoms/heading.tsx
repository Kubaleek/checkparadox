import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type HeadingProps<T extends ElementType = "h2"> = HTMLAttributes<HTMLHeadingElement> & Readonly<{ 
  as?: T;
  size?: "display" | "xl" | "lg" | "md";
}>;

const SIZES = {
  display: "text-4xl sm:text-5xl lg:text-7xl",
  xl: "text-3xl sm:text-4xl lg:text-5xl",
  lg: "text-2xl sm:text-3xl",
  md: "text-xl sm:text-2xl",
} as const;

export function Heading<T extends ElementType = "h2">({
  as,
  size = "xl",
  className,
  ...props
}: HeadingProps<T>) {
  const Tag = as ?? "h2";
  return (
    <Tag
      className={cn("font-heading font-semibold leading-[1.08] tracking-[-0.045em] text-[#172638]", SIZES[size], className)}
      {...props}
    />
  );
}
