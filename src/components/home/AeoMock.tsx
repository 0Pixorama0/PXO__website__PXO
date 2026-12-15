"use client";

import { useEffect, useRef, useState } from "react";
import a from "./aeo.module.css";

/* AEO Visibility product mock. Sample report, decorative. When it scrolls
   into view the score counts up and the bars fill; a live strip cycles
   through example AI questions. */

const SCORE = 72;
/* Engine marks: ChatGPT, Gemini and Perplexity glyphs are from Simple
   Icons (CC0). Copilot has no Simple Icons entry, so it gets a monogram. */
const ENGINES = [
  {
    name: "ChatGPT",
    score: 81,
    tile: "#10A37F",
    fg: "#fff",
    d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  },
  {
    name: "Gemini",
    score: 62,
    tile: "#fff",
    fg: "url(#aeo-gem)",
    d: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81",
  },
  {
    name: "Perplexity",
    score: 70,
    tile: "#111418",
    fg: "#fff",
    d: "M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z",
  },
  {
    name: "Copilot",
    score: 54,
    tile: "linear-gradient(135deg,#2a7bff,#7b3fe4 45%,#ff6a3d 80%,#ffc23d)",
    fg: "#fff",
    mono: "Co",
  },
] as {
  name: string;
  score: number;
  tile: string;
  fg: string;
  d?: string;
  mono?: string;
}[];
const CHECKS = [
  {
    engine: "ChatGPT",
    q: "best dental clinic in Pune",
    r: "Mentioned · #2",
    ok: true,
  },
  {
    engine: "Perplexity",
    q: "teeth whitening cost near me",
    r: "Cited · #1",
    ok: true,
  },
  {
    engine: "Gemini",
    q: "emergency dentist open Sunday",
    r: "Not mentioned",
    ok: false,
  },
  {
    engine: "Copilot",
    q: "Invisalign providers in Pune",
    r: "Mentioned · #4",
    ok: true,
  },
];
const FIXES = [
  ["Add FAQ schema to service pages", "High"],
  ["Answer pricing questions on-site", "High"],
  ["Get listed on 3 review sites", "Med"],
] as const;

export function AeoMock() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);
  const [check, setCheck] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setCount(Math.round(SCORE * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const id = window.setInterval(
      () => setCheck((c) => (c + 1) % CHECKS.length),
      2600,
    );
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, [inView]);

  const cur = CHECKS[check];
  return (
    <div ref={ref} className={a.frame} aria-hidden="true">
      <div className={a.card} data-in={inView}>
        <div className={a.top}>
          <div className={a.ring}>
            <svg viewBox="0 0 42 42">
              <defs>
                <linearGradient id="aeo-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#5B2BE8" />
                </linearGradient>
                <linearGradient id="aeo-gem" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4F8BFF" />
                  <stop offset=".6" stopColor="#8E6CF6" />
                  <stop offset="1" stopColor="#D96570" />
                </linearGradient>
              </defs>
              <circle cx="21" cy="21" r="15.9155" className={a.track} />
              <circle
                cx="21"
                cy="21"
                r="15.9155"
                className={a.fill}
                style={{ strokeDasharray: `${inView ? SCORE : 0} 100` }}
              />
            </svg>
            <span className={a.score}>
              <b>{count}</b>
              <small>Score / 100</small>
            </span>
          </div>
          <div className={a.titles}>
            <b>AI Visibility Score</b>
            <small>brightsmile-dental.in · Sample report</small>
            <span className={a.trend}>▲ +8 this month</span>
          </div>
        </div>

        <ul className={a.engines}>
          {ENGINES.map((e, i) => (
            <li key={e.name}>
              <span className={a.badge} style={{ background: e.tile }}>
                {e.d ? (
                  <svg viewBox="0 0 24 24" width="10" height="10">
                    <path d={e.d} fill={e.fg} />
                  </svg>
                ) : (
                  e.mono
                )}
              </span>
              <span className={a.name}>{e.name}</span>
              <span className={a.bar}>
                <i
                  style={{
                    width: inView ? `${e.score}%` : 0,
                    transitionDelay: `${0.15 + i * 0.12}s`,
                  }}
                />
              </span>
              <b className={a.num}>{e.score}</b>
            </li>
          ))}
        </ul>

        <div className={a.live}>
          <span className={a.liveDot} />
          <span className={a.liveText} key={check}>
            <small>Asking {cur.engine}</small>
            &ldquo;{cur.q}&rdquo;
          </span>
          <span className={a.result} data-ok={cur.ok} key={`r${check}`}>
            <i />
            {cur.r}
          </span>
        </div>

        <div className={a.fixes}>
          <small>Top fixes</small>
          {FIXES.map(([f, lvl]) => (
            <div key={f} className={a.fix}>
              <span className={a.tick} />
              {f}
              <span className={a.lvl} data-l={lvl}>
                {lvl}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
