import { LogoMark } from "../Logo";
import s from "./home.module.css";

/* Hand-drawn style doodles for the PXO AI call card. Inline SVG so they
   cost no requests and stay crisp under the card's zoom. All decorative. */

export function AgentAvatar() {
  return (
    <span className={s.agentAv} aria-hidden="true">
      <LogoMark size={52} id="pxo-agent" />
    </span>
  );
}

/* Illustrated face avatars for the two sides of the conversation. */
export function CallerAvatar() {
  return (
    <svg className={s.bubAv} viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <clipPath id="av-caller">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#av-caller)">
        <rect width="32" height="32" fill="#FFE2D6" />
        {/* shoulders */}
        <path d="M4 33c1-6.5 5.8-9.5 12-9.5S27 26.5 28 33z" fill="#FF5A36" />
        <path d="M13 23.6h6l-.4 2.6a2.6 2.6 0 0 1-5.2 0z" fill="#E8A27D" />
        {/* hair back */}
        <path d="M8.6 15.5c-.6-6 2.6-9.6 7.4-9.6s8.2 3.4 7.6 9.6c-.2 2.6-.8 5-2 6.4H10.6c-1.2-1.4-1.8-3.8-2-6.4z" fill="#3B2A22" />
        {/* face */}
        <ellipse cx="16" cy="16.2" rx="5.6" ry="6.4" fill="#F4B993" />
        {/* fringe */}
        <path d="M10.2 14.2c1.6-3.8 4.6-5.4 8.4-4.6 1.8.4 3 1.6 3.4 3.6-2.6-.2-5-1-7-2.6-1 1.8-2.6 3-4.8 3.6z" fill="#3B2A22" />
        <circle cx="13.9" cy="16.6" r=".8" fill="#2A1B14" />
        <circle cx="18.1" cy="16.6" r=".8" fill="#2A1B14" />
        <path d="M14.4 19.4q1.6 1.2 3.2 0" stroke="#B5543A" strokeWidth=".9" fill="none" strokeLinecap="round" />
        <circle cx="12.6" cy="18.6" r="1" fill="#FF8F7A" opacity=".45" />
        <circle cx="19.4" cy="18.6" r="1" fill="#FF8F7A" opacity=".45" />
      </g>
    </svg>
  );
}

export function AgentMini() {
  return (
    <svg className={s.bubAv} viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="av-agent-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B2BE8" />
          <stop offset="1" stopColor="#C13BD2" />
        </linearGradient>
        <clipPath id="av-agent">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#av-agent)">
        <rect width="32" height="32" fill="url(#av-agent-g)" />
        {/* shoulders */}
        <path d="M4 33c1-6.5 5.8-9.5 12-9.5S27 26.5 28 33z" fill="#fff" />
        <path d="M13 23.6h6l-.4 2.6a2.6 2.6 0 0 1-5.2 0z" fill="#C98A64" />
        {/* face */}
        <ellipse cx="16" cy="16.2" rx="5.6" ry="6.4" fill="#DDA27B" />
        {/* short hair */}
        <path d="M10.3 14.6c-.4-4.6 2.2-7.4 5.7-7.4 3.8 0 6.2 2.6 5.7 7.4-.6-1.8-1.6-3-3.2-3.4-2 .8-4.8.9-6.8.3-.8.8-1.2 1.8-1.4 3.1z" fill="#1E1630" />
        <circle cx="13.9" cy="16.6" r=".8" fill="#1E1630" />
        <circle cx="18.1" cy="16.6" r=".8" fill="#1E1630" />
        <path d="M14.4 19.3q1.6 1.2 3.2 0" stroke="#8A4A30" strokeWidth=".9" fill="none" strokeLinecap="round" />
        {/* headset */}
        <path d="M9.4 16.4a6.6 6.6 0 0 1 13.2 0" stroke="#1B1A2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <rect x="8.2" y="15" width="2.6" height="4" rx="1.2" fill="#FFB31A" />
        <rect x="21.2" y="15" width="2.6" height="4" rx="1.2" fill="#FFB31A" />
        <path d="M22.5 19v.8a2.4 2.4 0 0 1-2.4 2.4h-1.4" stroke="#1B1A2B" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BookedChip() {
  return (
    <div className={s.booked}>
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
        <rect x="3" y="5" width="22" height="20" rx="5" fill="#EEE8FF" />
        <rect x="3" y="5" width="22" height="7" rx="3.5" fill="var(--v)" />
        <path d="M9 3v4M19 3v4" stroke="#1B1A2B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9.5 18l3 3 6-6.5" stroke="#19C37D" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>
        <b>Friday, 10:30</b>
        <small>Booked · confirmation sent by SMS</small>
      </span>
      <span className={s.bookedTick}>Booked</span>
    </div>
  );
}

const CH: { label: string; bg: string; fg: string; d: string; stroke?: boolean }[] = [
  {
    label: "Phone",
    bg: "#EEE8FF",
    fg: "var(--v)",
    d: "M8.6 4.5h-2A1.6 1.6 0 0 0 5 6.2c.3 7 5.8 12.5 12.8 12.8a1.6 1.6 0 0 0 1.7-1.6v-2l-3.3-1.4-1.6 1.6a9 9 0 0 1-4.2-4.2l1.6-1.6z",
  },
  {
    label: "WhatsApp",
    bg: "#DDF7EA",
    fg: "#19A866",
    d: "M12 4.2a7.8 7.8 0 0 0-6.7 11.8L4.3 19.8l3.9-1a7.8 7.8 0 1 0 3.8-14.6zm3.9 10.7c-.2.5-1 .9-1.5 1-.4 0-.9.1-2.8-.7a8.4 8.4 0 0 1-3.3-3c-.3-.4-.7-1.2-.7-2s.4-1.2.6-1.4c.2-.2.4-.2.5-.2h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.5.7c-.1.1-.2.3 0 .5a6 6 0 0 0 2.9 2.5c.2.1.3.1.5-.1l.7-.8c.1-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3 0 .1 0 .5-.2.9z",
  },
  {
    label: "Instagram",
    bg: "#FFE3F0",
    fg: "#E1306C",
    stroke: true,
    d: "M8.5 4.5h7a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zM16.4 7.4v.1",
  },
  {
    label: "Telegram",
    bg: "#E0F3FC",
    fg: "#229ED9",
    d: "M19.6 5.2 4.8 10.9c-1 .4-1 1 0 1.3l3.8 1.2 1.4 4.4c.2.5.4.6.8.2l2-1.9 4 2.9c.7.4 1.2.2 1.4-.7l2.5-11.7c.3-1.1-.4-1.6-1.1-1.4zm-2.8 3-7 6.3-.3 3-1.2-3.8z",
  },
];

export function ChannelRow() {
  return (
    <div className={s.channels}>
      {CH.map((c) => (
        <span key={c.label} className={s.ch} style={{ background: c.bg }} title={c.label}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            {c.stroke ? (
              <path d={c.d} fill="none" stroke={c.fg} strokeWidth="1.9" strokeLinecap="round" />
            ) : (
              <path d={c.d} fill={c.fg} />
            )}
          </svg>
          {c.label}
        </span>
      ))}
      <span className={s.chMore}>+9 more</span>
    </div>
  );
}
