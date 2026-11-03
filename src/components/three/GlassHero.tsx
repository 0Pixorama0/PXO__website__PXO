"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/* Client-only mount for the WebGL hero.

   Three gates before it loads, because a 3D hero that blocks or janks is
   worse than no 3D hero:
   - never server rendered (WebGL has no SSR equivalent)
   - only after the browser is idle, so it never competes with first paint
   - only where WebGL actually exists, and not on small screens, where the
     cost is highest and the object would be too small to read

   When any gate fails the CSS fallback below stands in: the same mark, in
   layered glass, with no canvas.                                            */

const GlassScene = dynamic(() => import("./GlassScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export function GlassHero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 860px)").matches;
    if (!wide || !hasWebGL()) return;

    const start = () => setReady(true);
    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    const w = window as IdleWindow;
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(start, { timeout: 1800 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(start, 400);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="ghero">
      {ready ? <GlassScene /> : null}
      <div className={`ghero__fallback ${ready ? "is-hidden" : ""}`} aria-hidden="true">
        <div className="ghero__tile glass glass--lg" />
        <div className="ghero__ring" />
        <div className="ghero__shard ghero__shard--1 glass" />
        <div className="ghero__shard ghero__shard--2 glass" />
      </div>
    </div>
  );
}
