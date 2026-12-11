import Image from "next/image";

type LogoVariant = "badge" | "full";

type LogoProps = {
  className?: string;
  /** "badge" = FR monogram only. "full" = full FREERANGE lockup. */
  variant?: LogoVariant;
  /** Kept for API compatibility; the lockup artwork has no URL line. */
  showUrl?: boolean;
  /** On dark backgrounds the mark sits on a cream tile so the green F stays visible. */
  onDark?: boolean;
  /** Accessible label. */
  title?: string;
};

export const BRAND = {
  forest: "#1E3A2B",
  gold: "#A9844F",
  cream: "#F3EFE6",
};

/**
 * FreeRange brand logo — the official artwork (public/brand/*.png, cut out from
 * the supplied logo with the paper background made transparent).
 */
export function Logo({
  className,
  variant = "badge",
  onDark = false,
  title = "FreeRange Mobile Golf Simulator",
}: LogoProps) {
  const src = variant === "full" ? "/brand/freerange-logo.png" : "/brand/freerange-mark.png";
  const [w, h] = variant === "full" ? [640, 479] : [360, 242];

  const img = (
    <Image
      src={src}
      alt={title}
      width={w}
      height={h}
      priority
      className="h-full w-full object-contain"
    />
  );

  if (!onDark) return <span className={`block ${className ?? ""}`}>{img}</span>;

  return (
    <span
      className={`flex items-center justify-center rounded-xl bg-cream ${
        variant === "full" ? "p-6 sm:p-8" : "p-1"
      } ${className ?? ""}`}
    >
      {img}
    </span>
  );
}
