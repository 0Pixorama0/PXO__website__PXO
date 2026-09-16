"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ElementType,
  type CSSProperties,
} from "react";

/* Shared, dependency-free viewport watcher based on scroll position.
   More robust than IntersectionObserver across embedded/preview browsers,
   and reveals on programmatic scroll too. Reveal is one-shot. */
type Watcher = { el: HTMLElement; cb: () => void };
const watchers = new Set<Watcher>();
let bound = false;

function sweep() {
  const vh = window.innerHeight || 800;
  watchers.forEach((w) => {
    const r = w.el.getBoundingClientRect();
    if (r.top < vh * 0.9 && r.bottom > 0) {
      w.cb();
      watchers.delete(w);
    }
  });
}
/* Marks the document once JS is alive, so .reveal only starts hidden when
   something is actually able to reveal it again. */
function markJsReveal() {
  if (typeof document === "undefined") return;
  document.documentElement.classList.add("js-reveal");
}

function ensureBound() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener("scroll", sweep, { passive: true });
  window.addEventListener("resize", sweep);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    markJsReveal();
    const el = ref.current;
    if (!el) return;
    let done = false;
    const cb = () => {
      if (done) return;
      done = true;
      setInView(true);
    };
    const vh = window.innerHeight || 800;
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.9 && r.bottom > 0) {
      cb();
      return;
    }
    const w: Watcher = { el, cb };
    watchers.add(w);
    ensureBound();
    return () => {
      watchers.delete(w);
    };
  }, []);
  return { ref, inView };
}

/* Scroll-reveal wrapper: entrance transform + stagger via delay. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
}) {
  const { ref, inView } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/* Adds `is-in` when visible — drives CSS-child animations (bars, lines). */
export function InView({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const { ref, inView } = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={`${inView ? "is-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/* Animated number that counts up when scrolled into view.
   Honors reduced-motion by snapping to the final value. */
export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  raw = false,
  duration = 1500,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  raw?: boolean;
  duration?: number;
}) {
  const { ref, inView } = useReveal<HTMLSpanElement>();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || raw) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(value * easeOutCubic(p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, raw]);

  const shown = raw
    ? value.toString()
    : display.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

  return (
    <span ref={ref}>
      {prefix}
      {shown}
      {suffix && <span className="u">{suffix}</span>}
    </span>
  );
}
