"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./about.module.css";

/* Flags the About heading once it scrolls into view so about.module.css can
   run the entrance. */
export function AboutReveal({ className, children }: { className?: string; children: ReactNode }) {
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
      { threshold: 0.3 },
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
