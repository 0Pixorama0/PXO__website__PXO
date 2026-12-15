"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "../Logo";
import { homeNav } from "@/lib/home";
import s from "./home.module.css";

/* `base` is "/" on pages other than the homepage, so the section links
   ("#products") go back to the homepage instead of nowhere. */
export function Header({ base = "" }: { base?: string }) {
  const to = (href: string) => (href.startsWith("#") ? base + href : href);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={solid || open ? s.solid : undefined}>
      <div className={s.wrap}>
        <nav className={s.nav} aria-label="Main">
          <a className={s.logo} href={base || "#main"}>
            <LogoMark size={46} id="home-nav" />
            Pixorama
          </a>
          <div className={s.links}>
            {homeNav.map((n) => (
              <a key={n.href} href={to(n.href)}>
                {n.label}
              </a>
            ))}
          </div>
          <div className={s.navr}>
            <a className={`${s.txt} ${s.navContact}`} href={to("#contact")}>
              Contact
            </a>
            <a className={s.btn} href={to("#contact")}>
              Book a discovery call
            </a>
            <button
              className={s.menu}
              type="button"
              aria-expanded={open}
              aria-controls="home-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </nav>
        <div className={`${s.drawer} ${open ? s.open : ""}`} id="home-drawer" onClick={() => setOpen(false)}>
          {homeNav.map((n) => (
            <a key={n.href} href={to(n.href)}>
              {n.label}
            </a>
          ))}
          <a href={to("#contact")}>Contact</a>
        </div>
      </div>
    </header>
  );
}
