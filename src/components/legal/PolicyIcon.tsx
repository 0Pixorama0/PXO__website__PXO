import type { ReactNode } from "react";
import type { PolicyKey } from "@/lib/legal";
import t from "./legal.module.css";

const ICONS: Record<PolicyKey, ReactNode> = {
  privacy: <path d="M12 3l7 2.8v5.4c0 4.3-2.9 8-7 9.8-4.1-1.8-7-5.5-7-9.8V5.8zM9.5 12l1.8 1.8 3.4-3.6" />,
  terms: <path d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 12.5h6.5M9 16h4.5" />,
  cookies: (
    <path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.3-3 3 3 0 0 1-3.4-3.3A3 3 0 0 1 12 3zM9 10.5h.01M10 15h.01M14.5 13.5h.01" />
  ),
  ai: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z" />,
};

export function PolicyIcon({ k, size = 20 }: { k: PolicyKey; size?: number }) {
  return (
    <svg className={t.icon} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {ICONS[k]}
    </svg>
  );
}
