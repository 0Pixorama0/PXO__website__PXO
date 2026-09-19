"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "./Icons";

const KEY = "pixorama.theme";

function isDarkNow() {
  const stored = localStorage.getItem(KEY);
  if (stored === "dark") return true;
  if (stored === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/** Overrides the OS preference via data-theme; clearing it (system) falls
    back to prefers-color-scheme. Mirrors the inline script in layout.tsx
    that sets the attribute before paint, so there is no flash to correct. */
export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(isDarkNow());
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem(KEY, next ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  if (dark === null) return <span className="theme-toggle" aria-hidden="true" />;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? <Sun width={17} height={17} /> : <Moon width={17} height={17} />}
    </button>
  );
}
