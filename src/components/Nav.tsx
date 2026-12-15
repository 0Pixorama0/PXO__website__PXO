"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ArrowRight } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { nav } from "@/lib/content";

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const current = (href: string) =>
    href === path ? "page" : href !== "/" && path.startsWith(`${href}/`) ? "true" : undefined;

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav ${stuck ? "is-stuck" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__in">
        <a href="/" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="nav__link" aria-current={current(n.href)}>
              {n.label}
              {n.menu ? <i className="nav__caret" aria-hidden="true" /> : null}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <ThemeToggle />
          <a href="/#contact" className="btn btn--brand btn--sm nav__cta">
            Book a discovery call <ArrowRight className="arw" />
          </a>
          <button
            className="nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`sheet ${open ? "is-open" : ""}`} inert={!open}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="sheet__link" aria-current={current(n.href)} onClick={() => setOpen(false)}>
            {n.label}
            <ArrowRight />
          </a>
        ))}
        <a href="/#contact" className="btn btn--brand sheet__cta" onClick={() => setOpen(false)}>
          Book a discovery call <ArrowRight className="arw" />
        </a>
      </div>
    </header>
  );
}
