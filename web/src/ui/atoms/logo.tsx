import Image from "next/image";

type LogoVariant = "mark" | "wordmark";
type LogoSize = 24 | 32 | 48 | 64 | 128 | 256;

type LogoProps = Readonly<{
  variant?: LogoVariant;
  size?: LogoSize;
  decorative?: boolean;
  alt?: string;
  priority?: boolean;
  unoptimized?: boolean;
  className?: string;
}>;

const WORDMARK_NATURAL_SIZE = {
  width: 111,
  height: 28,
} as const;

export function Logo({
  variant = "mark",
  size = 48,
  decorative = false,
  alt = "Paradox",
  priority = false,
  unoptimized = true,
  className,
}: LogoProps) {
  const isDecorativeMark = variant === "mark" && decorative;
  const isWordmark = variant === "wordmark";

  const src = isWordmark ? "/brand/logo-text.png" : `/brand/logo-${size}.png`;
  const width = isWordmark ? WORDMARK_NATURAL_SIZE.width : size;
  const height = isWordmark ? WORDMARK_NATURAL_SIZE.height : size;

  return (
    <Image
      src={src}
      alt={isDecorativeMark ? "" : alt}
      aria-hidden={isDecorativeMark || undefined}
      width={width}
      height={height}
      priority={priority}
      unoptimized={unoptimized}
      className={className}
    />
  );
}
