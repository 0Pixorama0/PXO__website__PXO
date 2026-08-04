/* PXO monogram — gradient square (PX) plus the violet ring that reads as the O.
   Matches the supplied logo exactly: no outer frame. One geometry, shared by
   the nav, the footer, the product mock and the favicon, so the mark cannot
   drift between them.

   Aspect is 197 x 122. Pass `size` as the WIDTH; height follows. */

const W = 197;
const H = 122;

export function LogoMark({ size = 38, id = "pxo" }: { size?: number; id?: string }) {
  return (
    <svg
      width={size}
      height={(size / W) * H}
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B2BE8" />
          <stop offset="100%" stopColor="#C13BD2" />
        </linearGradient>
      </defs>
      <rect width="122" height="122" rx="30" fill={`url(#${id}-g)`} />
      <text
        x="61"
        y="63"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontSize="57"
        fontWeight="800"
        letterSpacing="-2.5"
        fontFamily="var(--font-sans)"
      >
        PX
      </text>
      <circle cx="163" cy="61" r="27.5" stroke="#6248E8" strokeWidth="13" fill="none" />
    </svg>
  );
}

/** Just the square half, for places too tight for the full lockup. */
export function LogoSquare({ size = 22, id = "pxos" }: { size?: number; id?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 122 122" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B2BE8" />
          <stop offset="100%" stopColor="#C13BD2" />
        </linearGradient>
      </defs>
      <rect width="122" height="122" rx="30" fill={`url(#${id}-g)`} />
      <text
        x="61"
        y="64"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontSize="57"
        fontWeight="800"
        letterSpacing="-2.5"
        fontFamily="var(--font-sans)"
      >
        PX
      </text>
    </svg>
  );
}

export function Logo({ size = 46 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} id="nav" />
      <span className="logo__word">Pixorama</span>
    </span>
  );
}
