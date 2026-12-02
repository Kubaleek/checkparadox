import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type ResponsiveImageProps = ImageProps & Readonly<{
  alt: string;
  frameClassName?: string;
  reveal?: boolean;
}>;

export function ResponsiveImage({ alt, frameClassName, className, reveal = true, ...props }: ResponsiveImageProps) {
  return (
    <div data-scroll-reveal={reveal ? "true" : undefined} className={cn("relative w-full overflow-hidden", frameClassName)}>
      <Image alt={alt} className={cn("h-full w-full object-cover", className)} {...props} />
    </div>
  );
}
