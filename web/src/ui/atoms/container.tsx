import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & Readonly<{
  size?: "content" | "wide" | "full";
  padding?: "default" | "none";
}>;

const SIZES = {
  content: "max-w-7xl",
  wide: "max-w-352",
  full: "max-w-none",
} as const;

export function Container({ size = "content", padding = "default", className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full", padding === "default" && "px-5 sm:px-8", SIZES[size], className)} {...props} />;
}
