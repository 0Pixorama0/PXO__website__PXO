/* Animated counterparts to the static Mail / Globe / WhatsApp marks, drawn to
   the same 24px grid and stroke weight so the contact cards still read as a
   set. Each one idles gently and reacts when its card is hovered; the moving
   parts are classed so the motion lives in CSS. */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MailAnim({ width = 20, height = 20 }) {
  return (
    <svg {...base} width={width} height={height} className="cico cico--mail" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      {/* the flap tips open on hover, like a lid being lifted */}
      <path className="cico__flap" d="M3.5 7.5l8.5 6 8.5-6" />
    </svg>
  );
}

export function GlobeAnim({ width = 20, height = 20 }) {
  return (
    <svg {...base} width={width} height={height} className="cico cico--globe" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      {/* squeezing the meridian left to right reads as the globe turning */}
      <path
        className="cico__meridian"
        d="M12 3c2.5 2.6 3.9 5.7 3.9 9s-1.4 6.4-3.9 9c-2.5-2.6-3.9-5.7-3.9-9s1.4-6.4 3.9-9z"
      />
    </svg>
  );
}

export function WhatsAppAnim({ width = 20, height = 20 }) {
  return (
    <svg {...base} width={width} height={height} className="cico cico--wa" aria-hidden="true">
      {/* a signal ring leaving the bubble, then the typing dots */}
      <circle className="cico__ping" cx="12" cy="12" r="9.5" />
      <path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3z" />
      <g className="cico__dots" strokeWidth="2.1">
        <path className="cico__dot" d="M8.6 12h.01" />
        <path className="cico__dot" d="M12 12h.01" />
        <path className="cico__dot" d="M15.4 12h.01" />
      </g>
    </svg>
  );
}
