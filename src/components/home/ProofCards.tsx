"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { homeHandover, homeZones } from "@/lib/home";
import Image from "next/image";
import { LogoMark } from "../Logo";
import s from "./home.module.css";
import p from "./proof.module.css";

/* The three proof cards in "Built like it is ours". Each plays its
   transition once, when the grid scrolls into view: numbers count up,
   ownership passes from Pixorama to the client line by line, the uptime
   year draws in week by week and the team timeline slides into place.
   The clocks and the "now" line are live. */

/* Duotone icons: a soft filled shape under a crisp stroke. */
const HANDOVER_META: Record<string, { sub: string; icon: ReactNode }> = {
  "Source code": {
    sub: "Git repository, full history",
    icon: (
      <>
        <rect className={p.fillShape} x="3" y="4.5" width="18" height="15" rx="3" />
        <rect x="3" y="4.5" width="18" height="15" rx="3" />
        <path d="M3 8.5h18" />
        <path d="M9.5 12l-2 2 2 2M14.5 12l2 2-2 2" />
      </>
    ),
  },
  "Intellectual property": {
    sub: "Assigned to you by contract",
    icon: (
      <>
        <path className={p.fillShape} d="M12 3l7 2.8v5.4c0 4.3-2.9 8-7 9.8-4.1-1.8-7-5.5-7-9.8V5.8z" />
        <path d="M12 3l7 2.8v5.4c0 4.3-2.9 8-7 9.8-4.1-1.8-7-5.5-7-9.8V5.8z" />
        <path d="M14 10.2a2.6 2.6 0 1 0 0 3.6" />
      </>
    ),
  },
  Infrastructure: {
    sub: "Runs in your cloud account",
    icon: (
      <>
        <path className={p.fillShape} d="M7.5 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 18z" />
        <path d="M7.5 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 18z" />
        <path d="M9.5 14.5h5M12 12v5" />
      </>
    ),
  },
  Documentation: {
    sub: "Runbooks, ADRs and diagrams",
    icon: (
      <>
        <path className={p.fillShape} d="M6 3.5h8.5L19 8v12.5H6z" />
        <path d="M6 3.5h8.5L19 8v12.5H6z" />
        <path d="M14 3.5V8.5h5M9 12.5h6.5M9 16h4.5" />
      </>
    ),
  },
};

/* Weeks with a short incident, so the year bar reads as real data. */
const INCIDENTS = new Set([13, 37]);

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function useCount(target: number, run: boolean, ms: number) {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setV(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, ms]);
  return v;
}

const k = (n: number) => ({ "--k": n }) as CSSProperties;

export function ProofCards() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const own = useCount(100, inView, 1400);
  const up = useCount(99.98, inView, 1600);

  return (
    <div ref={ref} className={`${s.proof} ${p.root}`} data-in={inView}>
      {/* Ownership */}
      <article className={`${s.own} ${p.card}`} data-rv>
        <div>
          <b className={s.big}>{Math.round(own)}%</b>
          <h3>Everything we build ends up in your name.</h3>
        </div>

        <div className={p.transfer} aria-hidden="true">
          <span className={p.node}>
            <LogoMark size={40} id="proof-px" />
            <span className={p.sr}>Pixorama</span>
          </span>
          <span className={p.pipe}>
            <i />
            <i />
            <i />
          </span>
          <span className={p.client}>
            <Image src="/img/home/client-avatar.jpg" alt="" width={160} height={160} sizes="44px" />
            <span className={p.badge}>
              <svg viewBox="0 0 16 16" width="9" height="9">
                <path d="M3.5 8.4l2.8 2.8 6.2-6.4" />
              </svg>
            </span>
          </span>
        </div>

        <div className={p.deed}>
          <div className={p.deedTop} aria-hidden="true">
            <span>Project handover</span>
            <span>Owner</span>
          </div>
          <ul>
            {homeHandover.map((item, i) => {
              const meta = HANDOVER_META[item];
              return (
                <li key={item} style={k(i)}>
                  <span className={p.ic} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      {meta?.icon}
                    </svg>
                  </span>
                  <span className={p.lbl}>
                    {item}
                    {meta && <small>{meta.sub}</small>}
                  </span>
                  <span className={p.owner}>
                    <i className={p.from} aria-hidden="true">
                      Pixorama
                    </i>
                    <i className={p.to}>
                      <span className={p.toTick} aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="10" height="10">
                          <path d="M3.5 8.4l2.8 2.8 6.2-6.4" />
                        </svg>
                      </span>
                      You
                    </i>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className={p.deedFoot}>
            <span className={p.progress} aria-hidden="true">
              <i />
            </span>
            <span>
              Handover complete{" "}
              <b>
                {homeHandover.length}/{homeHandover.length}
              </b>
            </span>
            <svg className={p.sign} viewBox="0 0 90 28" aria-hidden="true">
              <path
                pathLength={1}
                d="M3 20c6-10 10-14 12-12s-6 14-2 14 8-16 12-16-4 12 0 12 6-8 9-8-1 7 2 7 5-6 8-6 0 5 3 5 6-3 10-4 10-1 23-2"
              />
            </svg>
          </div>
        </div>
      </article>

      {/* Uptime */}
      <article className={`${s.up} ${p.card}`} data-rv>
        <b className={s.big}>{up.toFixed(2)}%</b>
        <h3>SLA-backed uptime</h3>
        <p>Less than two hours of downtime in a year.</p>
        <div className={p.weeks} aria-hidden="true">
          {Array.from({ length: 52 }, (_, w) => (
            <i
              key={w}
              data-bad={INCIDENTS.has(w) || undefined}
              data-t={INCIDENTS.has(w) ? `Week ${w + 1} · 38 min` : `Week ${w + 1} · 100%`}
              style={k(w)}
            />
          ))}
        </div>
        <div className={p.weeksAxis} aria-hidden="true">
          <span>52 weeks ago</span>
          <span>Today</span>
        </div>
        <dl className={p.mini}>
          <div>
            <dt>Incidents</dt>
            <dd>2</dd>
          </div>
          <div>
            <dt>Downtime</dt>
            <dd>76 min</dd>
          </div>
          <div>
            <dt>Avg. recovery</dt>
            <dd>38 min</dd>
          </div>
        </dl>
      </article>

      {/* Team timeline */}
      <article className={`${s.where} ${p.card}`} data-rv>
        <h3>Three countries, remote-first since 2022</h3>
        <Timeline />
      </article>
    </div>
  );
}

/* Minutes east of UTC for a time zone at a given instant. */
function offsetMin(tz: string, at: Date) {
  const f = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(at);
  const g = (t: string) => Number(f.find((x) => x.type === t)?.value);
  const local = Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"));
  return Math.round((local - at.getTime()) / 60000);
}

const DAY = 1440;
const pct = (m: number) => `${(((m % DAY) + DAY) % DAY / DAY) * 100}%`;

function Timeline() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const utcMin = now ? now.getUTCHours() * 60 + now.getUTCMinutes() : 0;
  const rows = homeZones.map((z) => {
    const off = now ? offsetMin(z.tz, now) : 0;
    const local = (((utcMin + off) % DAY) + DAY) % DAY;
    const start = (((9 * 60 - off) % DAY) + DAY) % DAY; // 09:00 local, on the UTC axis
    const segs =
      start + 540 <= DAY
        ? [[start, 540]]
        : [
            [start, DAY - start],
            [0, start + 540 - DAY],
          ];
    const work = !!now && local >= 9 * 60 && local < 18 * 60;
    return { ...z, local, segs, work };
  });
  const working = rows.filter((r) => r.work).length;
  const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  return (
    <div className={p.tl}>
      <ul>
        {rows.map((r, i) => (
          <li key={r.tz} style={k(i)}>
            <span className={p.who}>
              <b>{r.country}</b>
              <small>{r.zone}</small>
            </span>
            <span className={p.lane} aria-hidden="true">
              {now &&
                r.segs.map(([a, len], j) => (
                  <i key={j} className={p.shift} style={{ left: pct(a), width: `${(len / DAY) * 100}%` }} />
                ))}
              {now && <span className={p.now} style={{ left: pct(utcMin) }} />}
            </span>
            <span className={p.clock}>
              <time dateTime={now?.toISOString()}>
                {now ? (
                  <>
                    {hhmm(r.local).slice(0, 2)}
                    <span className={p.colon}>:</span>
                    {hhmm(r.local).slice(3)}
                  </>
                ) : (
                  "--:--"
                )}
              </time>
              <small data-on={r.work}>{now ? (r.work ? "Working" : "Off hours") : " "}</small>
            </span>
          </li>
        ))}
      </ul>
      <div className={p.axis} aria-hidden="true">
        <span />
        <span className={p.ticks}>
          <i>00</i>
          <i>06</i>
          <i>12</i>
          <i>18</i>
          <i>24 UTC</i>
        </span>
        <span />
      </div>
      <p className={p.tlFoot}>
        {now ? (
          <>
            <i data-on={working > 0} />
            {working > 0
              ? `${working} of ${rows.length} teams in working hours right now`
              : "Out of hours in every country right now"}
          </>
        ) : (
          " "
        )}
      </p>
    </div>
  );
}
