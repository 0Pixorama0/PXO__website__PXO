"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import s from "./home.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Root of the homepage: owns smooth scrolling and every scroll-driven effect.
   Sections stay server components and opt in through data attributes. With
   JavaScript off or reduced motion on, everything is simply visible. */
export function HomeShell({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const all = <T extends HTMLElement>(q: string) => Array.from(el.querySelectorAll<T>(q));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const html = document.documentElement;
        /* globals.css sets scroll-behavior: smooth, which fights Lenis. */
        html.style.scrollBehavior = "auto";
        const lenis = new Lenis({ lerp: 0.1 });
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        lenis.on("scroll", ScrollTrigger.update);

        const onClick = (e: MouseEvent) => {
          if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
          const id = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href")?.slice(1);
          const target = id ? document.getElementById(id) : null;
          if (!target) return;
          e.preventDefault();
          history.pushState(null, "", id === "main" ? location.pathname : `#${id}`);
          /* Lenis already honours scroll-padding-top, which clears the header. */
          lenis.scrollTo(id === "main" ? 0 : target, { duration: 1.2 });
        };
        el.addEventListener("click", onClick);

        const rv = all("[data-rv]");
        gsap.set(rv, { y: 32, opacity: 0 });
        ScrollTrigger.batch(rv, {
          start: "top 88%",
          once: true,
          /* Clear the transform so the cards' own hover styles take over. */
          onEnter: (els) =>
            gsap.to(els, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: "transform" }),
        });

        return () => {
          el.removeEventListener("click", onClick);
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
          html.style.scrollBehavior = "";
        };
      });

      /* Each product panel sinks back as the next one slides over it. */
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 761px)", () => {
        const cards = all("[data-card]");
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card, {
            scale: 0.92,
            "--dim": 0.38,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 25%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${s.hp} ${className}`}>
      {children}
    </div>
  );
}
