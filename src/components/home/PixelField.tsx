"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import s from "./home.module.css";
import h from "./hero.module.css";

/* Two models share the hero: a sculpture of loose shapes, then the field of
   blocks. They take turns, and never swap while the cursor is on one.
   three.js loads on demand, so the hero text never waits for it. The still
   image stands in for the sculpture until then, and stays on touch devices
   (nothing to hover) or if WebGL is unavailable. */
const SHAPES_FOR = 8;
const FIELD_FOR = 16;
const AFTER_HOVER = 3;

type Show = "shapes" | "field";

export function PixelField() {
  const host = useRef<HTMLDivElement>(null);
  const shapes = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState<Show>("shapes");

  useEffect(() => {
    const el = host.current;
    const sculpture = shapes.current;
    if (!el || !sculpture) return;
    const cleanups: (() => void)[] = [];
    let cancelled = false;
    let current: Show = "shapes";
    const add = (dispose?: () => void) => dispose && cleanups.push(dispose);

    const takeTurns = () => {
      let left = SHAPES_FOR;
      let visible = true;
      const io = new IntersectionObserver((es) => (visible = es[es.length - 1].isIntersecting));
      io.observe(el);
      const id = window.setInterval(() => {
        if (!visible || document.hidden) return;
        const hovered = "hot" in (current === "field" ? el : sculpture).dataset;
        left = hovered ? Math.max(left, AFTER_HOVER) : left - 0.25;
        if (left > 0) return;
        current = current === "field" ? "shapes" : "field";
        left = current === "field" ? FIELD_FOR : SHAPES_FOR;
        setShow(current);
      }, 250);
      add(() => {
        window.clearInterval(id);
        io.disconnect();
      });
    };

    /* Fetch the 3D code straight away, in parallel with the rest of the
       page, instead of after the load event; only the mounting waits. */
    const sculptureCode = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ? import("./service-models").catch(() => null)
      : null;
    const fieldCode = import("./pixel-scene").catch(() => null);

    const sculptureReady = () =>
      new Promise<void>((done) => {
        if (!sculptureCode || "ready" in sculpture.dataset) return done();
        const mo = new MutationObserver(() => {
          if ("ready" in sculpture.dataset) finish();
        });
        const cap = window.setTimeout(() => finish(), SHAPES_FOR * 1000);
        const finish = () => {
          mo.disconnect();
          window.clearTimeout(cap);
          done();
        };
        mo.observe(sculpture, { attributes: true, attributeFilter: ["data-ready"] });
        add(finish);
      });

    const start = async () => {
      try {
        if (sculptureCode) {
          const mod = await sculptureCode;
          if (cancelled) return;
          if (mod) add(mod.mountServiceModels([sculpture]));
        }
        /* The field is only shown after the sculpture's turn, so build it once
           the sculpture is on screen: both compiling at once slowed the first. */
        await sculptureReady();
        if (cancelled) return;
        const mod = await fieldCode;
        if (cancelled || !mod) return;
        add(mod.mountPixelScene(el, takeTurns, () => current === "field"));
      } catch {
        /* WebGL failed: the still image remains. */
      }
    };
    /* Mount at the first idle moment after hydration, so the scene never
       delays the first tap, but without waiting for every image to load. */
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idleId = hasIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 600 })
      : setTimeout(() => void start(), 200);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idleId as number);
      else clearTimeout(idleId);
      cleanups.forEach((f) => f());
      setShow("shapes");
    };
  }, []);

  return (
    <div ref={host} className={`${s.hgl} ${h.visual}`} data-show={show} aria-hidden="true">
      <div ref={shapes} className={s.shapes} data-model="hero" />
      <Image
        className={s.fb}
        src="/img/home/hero.webp"
        width={1121}
        height={887}
        alt=""
        priority
        sizes="(max-width: 920px) 76vw, 50vw"
      />
    </div>
  );
}
