"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { homeSteps } from "@/lib/home";
import s from "./home.module.css";
import t from "./process.module.css";

/* The five delivery steps. When the row scrolls into view each line draws
   in turn with a glowing head, then its text rises in; after that a soft
   light keeps travelling along the lines from step to step. */
export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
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
    <ol ref={ref} className={`${s.steps} ${t.root}`} data-in={inView}>
      {homeSteps.map((p, i) => (
        <li
          key={p.name}
          className={t.step}
          style={{ "--k": i, "--c": p.line, "--l": p.label, "--n": homeSteps.length } as CSSProperties}
        >
          <span className={t.line} aria-hidden="true">
            <i className={t.fill} />
            <i className={t.shine} />
          </span>
          <span className={t.n}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            Step {i + 1}
          </span>
          <h3>{p.name}</h3>
          <p>{p.body}</p>
        </li>
      ))}
    </ol>
  );
}
