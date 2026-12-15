"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./services.module.css";

/* Flags the services block once it scrolls into view so services.module.css
   can run the entrance, and feeds the pointer position to the card under it
   for the hover spotlight. */
export function ServicesReveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setInView(true);
            io?.disconnect();
          }
        },
        { threshold: 0.12 },
      );
      io.observe(el);
    } else {
      setInView(true);
    }

    const hover = window.matchMedia("(hover: hover)").matches;
    const move = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("article");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (hover) el.addEventListener("pointermove", move);
    return () => {
      io?.disconnect();
      if (hover) el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={ref} className={`${className ?? ""} ${t.root}`} data-in={inView}>
      {children}
    </div>
  );
}
