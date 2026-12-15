"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

/* Google Analytics sets cookies, so it loads only after a visitor accepts.
   Declining is exactly as easy, and the choice can be changed on /privacy. */

const KEY = "pixorama.analytics";
const EVENT = "pixorama:consent";
type Choice = "yes" | "no" | null;

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return null;
  }
}

/* Shown two seconds after load so it does not compete with the page's own
   entrance. "Change settings" opens a switch for analytics, off by default;
   closing with × counts as declining. GA only loads when `load` is set, so
   the banner can be tried in development without sending data. */
export function Consent({ gaId, load = true }: { gaId: string; load?: boolean }) {
  const [choice, setChoice] = useState<Choice | "loading">("loading");
  const [shown, setShown] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const sync = () => setChoice(read());
    sync();
    window.addEventListener(EVENT, sync);
    const id = window.setTimeout(() => setShown(true), 2000);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.clearTimeout(id);
    };
  }, []);

  const choose = (c: "yes" | "no") => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* Storage blocked: honour the choice for this page view only. */
    }
    setLeaving(true);
    window.setTimeout(() => setChoice(c), 320);
  };

  if (choice === "yes") {
    if (!load) return null;
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
        </Script>
      </>
    );
  }
  if (choice !== null || !shown) return null;

  return (
    <section
      className={`consent${leaving ? " consent--out" : ""}${settings ? " consent--set" : ""}`}
      role="dialog"
      aria-labelledby="consent-t"
      aria-describedby="consent-d"
      aria-modal="false"
    >
      <button type="button" className="consent__x" aria-label="Close and decline cookies" onClick={() => choose("no")}>
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>

      <div className="consent__head">
        <span className="consent__ic" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="26" height="26">
            <path
              className="consent__cookie"
              d="M16 3a13 13 0 1 0 13 13 4 4 0 0 1-4.6-4.2A4 4 0 0 1 19.6 7.6 4 4 0 0 1 16 3z"
            />
            <circle className="consent__chip" cx="11" cy="13" r="1.8" />
            <circle className="consent__chip" cx="12.5" cy="20.5" r="1.6" />
            <circle className="consent__chip" cx="19" cy="18" r="1.8" />
            <circle className="consent__chip" cx="21.5" cy="24" r="1.2" />
            <circle className="consent__crumb" cx="26" cy="6" r="1.2" />
            <circle className="consent__crumb" cx="23" cy="3.5" r="0.8" />
          </svg>
        </span>
        <div>
          <h2 id="consent-t">Cookies, your call.</h2>
          <p id="consent-d">
            We use cookies to understand which pages are most useful, so we can offer you the most relevant
            information. <a href="/privacy">Privacy policy</a>
          </p>
        </div>
      </div>

      <div className="consent__fold" aria-hidden={!settings}>
        <div>
          <div className="consent__set">
            <div className="consent__opt">
              <span>
                <b>Essential</b>
                <small>Needed for the site to work. Always on.</small>
              </span>
              <span className="consent__sw consent__sw--lock" aria-hidden="true" />
            </div>
            <label className="consent__opt">
              <span>
                <b>Analytics</b>
                <small>Google Analytics, to see which pages are useful.</small>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={analytics}
                tabIndex={settings ? 0 : -1}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span className="consent__sw" aria-hidden="true" />
            </label>
          </div>
        </div>
      </div>

      <div className="consent__row">
        {settings ? (
          <>
            <button type="button" className="consent__yes" onClick={() => choose(analytics ? "yes" : "no")}>
              Save my choice
            </button>
            <button type="button" className="consent__link" onClick={() => choose("yes")}>
              Accept all
            </button>
          </>
        ) : (
          <>
            <button type="button" className="consent__yes" onClick={() => choose("yes")}>
              Yes, I accept cookies
            </button>
            <button type="button" className="consent__link" onClick={() => setSettings(true)}>
              Change settings
            </button>
          </>
        )}
      </div>
    </section>
  );
}

/* Clears the saved choice and any Google Analytics cookies, then asks again. */
export function ConsentReset() {
  const reset = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* Nothing was stored. */
    }
    const host = location.hostname.split(".").slice(-2).join(".");
    document.cookie.split("; ").forEach((c) => {
      const name = c.split("=")[0];
      if (!name.startsWith("_ga")) return;
      for (const d of ["", `; domain=.${host}`, `; domain=.${location.hostname}`]) {
        document.cookie = `${name}=; max-age=0; path=/${d}`;
      }
    });
    /* A loaded tag cannot be unloaded, so start the page again without it. */
    location.reload();
  };
  return (
    <button type="button" className="legal__btn" onClick={reset}>
      Change my analytics choice
    </button>
  );
}
