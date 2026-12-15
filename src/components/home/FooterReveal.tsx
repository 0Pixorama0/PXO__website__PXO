"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./footer.module.css";

/* The site footer, flagged once it scrolls into view so footer.module.css
   can stagger its columns and links in. */
export function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer ref={ref} className={t.root} data-in={inView}>
      <div className={t.bg} aria-hidden="true">
        <i className={t.g1} />
        <i className={t.g2} />
      </div>
      {children}
    </footer>
  );
}
