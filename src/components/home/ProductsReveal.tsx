"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./products.module.css";

/* Reveals the products heading, then flags each product card as it scrolls
   into view so products.module.css can run its entrance. Cards only hide
   once this has mounted, so without JavaScript everything stays visible. */
export function ProductsReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-pr]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = "";
          io.unobserve(e.target);
        }
      },
      { threshold: 0.18 },
    );
    targets.forEach((x) => io.observe(x));
    setReady(true);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={t.root} data-ready={ready || undefined}>
      {children}
    </div>
  );
}
