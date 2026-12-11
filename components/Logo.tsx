"use client";

type LogoVariant = "badge" | "full";

type LogoProps = {
  className?: string;
  /** "badge" = FR monogram only. "full" = monogram + FREERANGE wordmark. */
  variant?: LogoVariant;
  /** Show the web address under the wordmark (full variant only). */
  showUrl?: boolean;
  /** Use light-on-dark coloring so the mark stays legible on dark green. */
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
 * FreeRange brand mark.
 *
 * Serif "F" (forest green) interlocked with a gold "R" whose leg sweeps out like
 * a fairway, with a small pin flag where the two letters meet. The "full"
 * variant adds the FREE (green) / RANGE (gold) wordmark and the
 * "MOBILE GOLF SIMULATOR" subtitle.
 *
 * NOTE: this is a vector redraw of the brand logo. Drop the original artwork in
 * /public/brand/ if you'd rather use it verbatim.
 */
export function Logo({
  className,
  variant = "badge",
  showUrl = false,
  onDark = false,
  title = "FreeRange Mobile Golf Simulator",
}: LogoProps) {
  const ink = onDark ? BRAND.cream : BRAND.forest;
  const gold = BRAND.gold;

  const monogram = (
    <g fontFamily="var(--font-fraunces), Georgia, serif" fontWeight="700">
      {/* F */}
      <text x="14" y="96" fontSize="104" fill={ink}>
        F
      </text>
      {/* R, tucked into the F */}
      <text x="50" y="100" fontSize="92" fill={gold}>
        R
      </text>
      {/* Fairway swoosh running from the F into the R's leg */}
      <path
        d="M30 104 C 46 86, 66 80, 92 78"
        fill="none"
        stroke={ink}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M40 106 C 56 92, 74 86, 96 84"
        fill="none"
        stroke={gold}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Pin flag */}
      <line x1="76" y1="78" x2="76" y2="54" stroke={ink} strokeWidth="2" />
      <path d="M76 54 L88 58 L76 62 Z" fill={ink} />
      <ellipse cx="76" cy="79" rx="3" ry="1" fill={ink} opacity="0.6" />
    </g>
  );

  if (variant === "badge") {
    return (
      <svg
        className={className}
        viewBox="0 0 120 120"
        role="img"
        aria-label={title}
        xmlns="http://www.w3.org/2000/svg"
      >
        {monogram}
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 120 180"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {monogram}
      <g fontFamily="var(--font-inter), Arial, sans-serif" textAnchor="middle">
        <text x="60" y="140" fontSize="17" fontWeight="800" letterSpacing="2.5">
          <tspan fill={ink}>FREE</tspan>
          <tspan fill={gold}>RANGE</tspan>
        </text>
        <line x1="54" y1="149" x2="66" y2="149" stroke={gold} strokeWidth="1" />
        <text x="60" y="161" fontSize="5.6" fontWeight="500" letterSpacing="1.6" fill={ink} opacity="0.9">
          MOBILE GOLF SIMULATOR
        </text>
        {showUrl && (
          <text x="60" y="173" fontSize="4.6" fontWeight="600" letterSpacing="1.2" fill={gold}>
            KANSAS CITY
          </text>
        )}
      </g>
    </svg>
  );
}
