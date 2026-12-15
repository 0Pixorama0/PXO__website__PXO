"use client";

import { useEffect, useRef } from "react";
import t from "./process.module.css";

/* Ambient light behind the dark process band: soft glows in the step
   colours drift slowly, and a spotlight follows the cursor across the
   section. Decorative; sits behind the content. */
export function ProcessGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.dataset.spot = "on";
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.dataset.spot = "off";
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className={t.glow} data-spot="off" aria-hidden="true">
      <i className={t.b1} />
      <i className={t.b2} />
      <i className={t.b3} />
      <i className={t.b4} />
      <i className={t.b5} />
      <span className={t.spot} />
      <span className={t.grain} />
    </div>
  );
}
