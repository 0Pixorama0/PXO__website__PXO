"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./faq.module.css";

/* Flags the FAQ block once it scrolls into view so the CSS in faq.module.css
   can stagger the header, rows and footer in. The answers stay in the served
   HTML; only their opacity and position animate. */
export function FaqReveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className ?? ""} ${t.root}`} data-in={inView}>
      {children}
    </div>
  );
}
