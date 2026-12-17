"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import s from "./home.module.css";
import h from "./hero.module.css";

/* The hero scene: the Pixorama developer on his platform, with his code
   cube, his rocket and the stack's app icons lifted onto their own layers
   at different depths. The scene tilts toward the cursor, so the layers
   slide against each other; on arrival the developer rises in and the
   pieces pop out one by one, the rocket launching in from below. Each piece
   then floats on its own. Coordinates are in a 800 x 940 stage. */

const W = 800;
const H = 940;

type Layer = { n: string; r: [number, number, number, number]; z: number; d: number; launch?: boolean };

/* r: x, y, width, height on the stage. z: depth in px. d: entrance delay. */
const LAYERS: Layer[] = [
  { n: "cube", r: [114, 136, 108, 108], z: 90, d: 0.85 },
  { n: "rocket", r: [432, 110, 92, 98], z: 120, d: 0.95, launch: true },
  { n: "brain", r: [612, 176, 84, 84], z: 70, d: 1.1 },
  { n: "cloud", r: [692, 332, 76, 76], z: 55, d: 1.18 },
  { n: "tag", r: [622, 482, 70, 75], z: 85, d: 1.26 },
  { n: "gear", r: [700, 632, 74, 76], z: 60, d: 1.34 },
];
/* The figure itself: the source picture, 540 x 940, at x = 40. */
const FIGURE: [number, number, number, number] = [40, 0, 540, 940];

const HeroModel = dynamic(() => import("./HeroModel").then((m) => m.HeroModel), { ssr: false });

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function HeroArt() {
  const art = useRef<HTMLDivElement>(null);
  /* The live 3D developer, on desktops with full motion only. */
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 921px) and (hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const id = window.setTimeout(() => setLive(true), 900);
    return () => window.clearTimeout(id);
  }, []);

  /* Tilt toward the cursor, eased, only where there is a cursor. */
  useEffect(() => {
    const el = art.current;
    const hero = el?.closest<HTMLElement>("[data-hero]");
    if (!el || !hero || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2 + 200)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2 + 150)));
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className={`${s.hgl} ${h.visual}`} aria-hidden="true">
      <div ref={art} className={h.art}>
        <div className={h.stage}>
          <span className={h.pad} />
          <Image
            className={`${h.base} ${ready ? h.baseOff : ""}`}
            src="/img/home/hero-char/figure.webp"
            width={FIGURE[2]}
            height={FIGURE[3]}
            alt=""
            priority
            sizes="(max-width: 920px) 80vw, 520px"
            style={{ left: pct(FIGURE[0], W), top: pct(FIGURE[1], H), width: pct(FIGURE[2], W), height: pct(FIGURE[3], H) }}
          />
          {live && (
            <span
              className={`${h.modelBox} ${ready ? h.modelOn : ""}`}
              style={{ left: pct(FIGURE[0], W), top: pct(FIGURE[1], H), width: pct(FIGURE[2], W), height: pct(FIGURE[3], H) }}
            >
              <HeroModel onReady={onReady} />
            </span>
          )}
          {LAYERS.map((l, i) => {
            const [x, y, w, hh] = l.r;
            return (
              <span
                key={l.n}
                className={`${h.layer} ${l.launch ? h.launch : ""}`}
                style={
                  {
                    left: pct(x, W),
                    top: pct(y, H),
                    width: pct(w, W),
                    height: pct(hh, H),
                    "--z": `${l.z}px`,
                    "--d": `${l.d}s`,
                    "--fd": `${5.5 + (i % 4) * 0.9}s`,
                    "--fo": `${-i * 0.7}s`,
                    "--rot": `${i % 2 ? -3 : 3}deg`,
                  } as CSSProperties
                }
              >
                <span className={h.bob}>
                  <Image src={`/img/home/hero-char/${l.n}.webp`} width={w * 2} height={hh * 2} alt="" unoptimized />
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
