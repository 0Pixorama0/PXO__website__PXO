import type { CSSProperties, ReactNode } from "react";
import type { PolicyKey } from "@/lib/legal";
import t from "./legal.module.css";

/* Two-tone icons: a soft filled shape (.duo) under a crisp outline, both
   in currentColor, so they work on white chips and on coloured tiles. */
const ICONS: Record<PolicyKey | "all", ReactNode> = {
  privacy: (
    <>
      <path className={t.duo} d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.4-7.5 10.1-4.4-1.7-7.5-5.5-7.5-10.1V5.8z" />
      <path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.4-7.5 10.1-4.4-1.7-7.5-5.5-7.5-10.1V5.8z" />
      <rect x="9" y="10.6" width="6" height="5" rx="1.2" />
      <path d="M10.3 10.6V9.2a1.7 1.7 0 0 1 3.4 0v1.4" />
    </>
  ),
  terms: (
    <>
      <path className={t.duo} d="M5.5 3h9l4 4v14h-13z" />
      <path d="M5.5 3h9l4 4v14h-13zM14.5 3v4h4" />
      <path d="M8.5 10.5h7M8.5 13.5h5" />
      <path d="M8.5 17.5c1-1.2 1.8-1.2 2.4 0s1.4 1.2 2.3 0 1.6-.8 2.3 0" />
    </>
  ),
  cookies: (
    <>
      <path className={t.duo} d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.3-3 3 3 0 0 1-3.4-3.3A3 3 0 0 1 12 3z" />
      <path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.3-3 3 3 0 0 1-3.4-3.3A3 3 0 0 1 12 3z" />
      <circle className={t.dot} cx="8.6" cy="10.2" r="1.15" />
      <circle className={t.dot} cx="9.8" cy="15.2" r="1.15" />
      <circle className={t.dot} cx="14.6" cy="14" r="1.15" />
    </>
  ),
  ai: (
    <>
      <rect className={t.duo} x="5.5" y="5.5" width="13" height="13" rx="3" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3" />
      <path d="M9 2.8v2.7M15 2.8v2.7M9 18.5v2.7M15 18.5v2.7M2.8 9h2.7M2.8 15h2.7M18.5 9h2.7M18.5 15h2.7" />
      <path d="M12 8.6l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z" />
    </>
  ),
  all: (
    <>
      <path className={t.duo} d="M7 6.5h10l2.5 2.5v11.5H7z" />
      <path d="M7 6.5h10l2.5 2.5v11.5H7z" />
      <path d="M4.5 17V3.5h10" />
      <path d="M10 12h6.5M10 15.5h4.5" />
    </>
  ),
};

/* Each policy's colour pair, from the homepage palette. */
export const POLICY_TONES: Record<PolicyKey | "all", [string, string]> = {
  privacy: ["#5b2be8", "#9b3fe0"],
  terms: ["#ff5a36", "#ff4fa3"],
  cookies: ["#f08c00", "#ffb31a"],
  ai: ["#0fae80", "#2e8bff"],
  all: ["#5b2be8", "#e05bd0"],
};

/** Inline style that sets --a1 / --a2 to a policy's colours. */
export const tone = (k: PolicyKey | "all", extra?: CSSProperties) =>
  ({ "--a1": POLICY_TONES[k][0], "--a2": POLICY_TONES[k][1], ...extra }) as CSSProperties;

export function PolicyIcon({ k, size = 20 }: { k: PolicyKey | "all"; size?: number }) {
  return (
    <svg className={t.icon} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {ICONS[k]}
    </svg>
  );
}
