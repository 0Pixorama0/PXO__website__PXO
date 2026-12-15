"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Flags each [data-r] block once it scrolls into view, so legal.module.css
   can bring it in. Nothing is hidden until this has run (data-ready), so
   the policies stay readable without JavaScript. */
export function LegalReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-r]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => (el.dataset.r = "in"));
      return;
    }
    root.dataset.ready = "";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.r = "in";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
