"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import t from "./modal.module.css";

/* Pop-up shell for a policy opened from a site link. The URL still changes
   to the policy's own address, so it can be shared, and a refresh shows the
   full page. Closing goes back in history, which returns to the page that
   was open underneath. Uses the native <dialog> for focus trapping and Esc. */
export function PolicyModal({
  title,
  updated,
  fullHref,
  children,
}: {
  title: string;
  updated?: string;
  fullHref?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  const close = () => router.back();

  return (
    <dialog
      ref={ref}
      className={t.dialog}
      aria-labelledby="pm-title"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className={t.panel}>
        <header className={t.head}>
          <div>
            <span className={t.eye}>Legal &amp; Policies</span>
            <h2 id="pm-title" className={t.title}>
              {title}
            </h2>
            {updated ? <p className={t.meta}>Last updated {updated}</p> : null}
          </div>
          <button type="button" className={t.x} onClick={close} aria-label="Close">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </header>
        <div className={t.scroll} data-lenis-prevent>
          {children}
        </div>
        {fullHref ? (
          <footer className={t.foot}>
            {/* A plain link, so it loads the full page instead of reopening the pop-up. */}
            <a href={fullHref}>Open full page ↗</a>
            <button type="button" onClick={close}>
              Close
            </button>
          </footer>
        ) : null}
      </div>
    </dialog>
  );
}
