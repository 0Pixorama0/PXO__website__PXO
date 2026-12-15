"use client";

import { useEffect, useState } from "react";
import t from "./legal.module.css";

/* Table of contents that highlights the section being read. On small
   screens it folds into a <details> so it does not push the policy down. */
export function LegalToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const list = (
    <ol className={t.tocList}>
      {items.map((i, n) => (
        <li key={i.id}>
          <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>
            <span>{String(n + 1).padStart(2, "0")}</span>
            {i.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className={t.toc} aria-label="On this page">
      <p className={t.tocHead}>On this page</p>
      <div className={t.tocWide}>{list}</div>
      <details className={t.tocFold}>
        <summary>On this page</summary>
        {list}
      </details>
    </nav>
  );
}
