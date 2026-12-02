import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type ResponsiveImageProps = ImageProps & Readonly<{
  alt: string;
  frameClassName?: string;
}>;

export function ResponsiveImage({ alt, frameClassName, className, ...props }: ResponsiveImageProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", frameClassName)}>
      <Image alt={alt} className={cn("h-full w-full object-cover", className)} {...props} />
    </div>
  );
}
