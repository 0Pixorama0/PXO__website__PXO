"use client";

import { useEffect, useState } from "react";

/* Ticking call timer on the PXO AI panel. */
export function CallClock() {
  const [secs, setSecs] = useState(42);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSecs((n) => (n + 1) % 600), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span>
      {pad(Math.floor(secs / 60))}:{pad(secs % 60)}
    </span>
  );
}
