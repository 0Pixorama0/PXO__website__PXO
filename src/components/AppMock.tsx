"use client";

/* ============================================================
   The product mock that carries the hero.

   Built as markup rather than a screenshot: it stays sharp on any
   display, themes from the same tokens as the rest of the site,
   costs nothing to load, and — because it is real DOM — the sidebar
   actually works. A visitor can click through six views instead of
   staring at a still image.
   ============================================================ */

import { useState } from "react";
import { LogoSquare } from "./Logo";
import { Activity, Check, Cpu, Database, Refresh, Shield, Window } from "./Icons";

const OWNER = { name: "Ananya Rao", first: "Ananya", role: "Admin", initials: "AR" };

const SIDE = [
  { id: "overview", label: "Overview", icon: Window },
  { id: "analytics", label: "Analytics", icon: Activity },
  { id: "projects", label: "Projects", icon: Database },
  { id: "models", label: "AI Models", icon: Cpu },
  { id: "security", label: "Security", icon: Shield },
  { id: "settings", label: "Settings", icon: Refresh },
];

const HEAD: Record<string, { title: string; note: string }> = {
  overview: { title: `Welcome back, ${OWNER.first}`, note: "Here’s what’s happening with your platform today." },
  analytics: { title: "Analytics", note: "Traffic, latency and error rate across every service." },
  projects: { title: "Projects", note: "Everything currently building, staging or live." },
  models: { title: "AI Models", note: "Which models answer, and what they cost to run." },
  security: { title: "Security", note: "Posture, controls and the last audit result." },
  settings: { title: "Settings", note: "Workspace defaults applied to every project." },
};

const TILES = [
  { label: "Active Users", value: "12,458", delta: "+12.5%" },
  { label: "API Requests", value: "128,672", delta: "+18.7%" },
  { label: "System Uptime", value: "99.98%", delta: "+0.02%" },
  { label: "Active Projects", value: "24", delta: "+4" },
];

const MODELS = [
  { name: "Claude Opus 5", pct: 68, colour: "var(--violet)" },
  { name: "Claude Sonnet 5", pct: 22, colour: "var(--blue)" },
  { name: "Others", pct: 10, colour: "var(--magenta)" },
];

const DEPLOYS = [
  { name: "Customer Insights Platform", meta: "v2.4.0 · Production", when: "May 18, 2026" },
  { name: "AI Recommendation Engine", meta: "v1.8.3 · Production", when: "May 17, 2026" },
  { name: "Workflow Automation System", meta: "v3.2.1 · Staging", when: "May 16, 2026" },
];

const PROJECTS = [
  { name: "Customer Insights Platform", meta: "12 services · AWS eu-west-1", state: "Live" },
  { name: "AI Recommendation Engine", meta: "6 services · GCP europe-west4", state: "Live" },
  { name: "Workflow Automation System", meta: "9 services · Azure northeurope", state: "Staging" },
  { name: "Partner Billing Gateway", meta: "4 services · AWS ap-south-1", state: "Build" },
];

const CONTROLS = [
  { name: "SOC 2 Type II", meta: "Audited Feb 2026 · no exceptions" },
  { name: "Encryption at rest", meta: "AES-256-GCM across all stores" },
  { name: "SSO and SCIM", meta: "Okta, Entra ID, Google Workspace" },
  { name: "Secrets rotation", meta: "Automated, 30-day cycle" },
];

const SETTINGS = [
  { name: "Default region", value: "eu-west-1" },
  { name: "Deployment approval", value: "Two reviewers" },
  { name: "Model routing", value: "Cost-aware" },
  { name: "Log retention", value: "90 days" },
];

/* Drawn once rather than randomised, so the marketing shot is identical
   on every render. */
const SERIES: Record<string, number[]> = {
  overview: [38, 44, 41, 52, 47, 58, 54, 63, 59, 71, 66, 78],
  analytics: [62, 55, 68, 61, 74, 66, 79, 71, 83, 76, 88, 81],
};

function curve(values: number[]) {
  const w = 520;
  const h = 120;
  const max = 96;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - (v / max) * (h - 12) - 6]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const mx = (x1 + x2) / 2;
    d += ` C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
  }
  return { d, area: `${d} L ${w} ${h} L 0 ${h} Z`, w, h };
}

function Chart({ id }: { id: string }) {
  const { d, area, w, h } = curve(SERIES[id] ?? SERIES.overview);
  return (
    <svg className="mock__chart" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`mockFill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.26" />
          <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#mockFill-${id})`} />
      <path d={d} fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Donut() {
  const R = 34;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <>
      <div className="mock__donutWrap">
        <svg className="mock__donut" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r={R} fill="none" stroke="var(--paper-3)" strokeWidth="11" />
          {MODELS.map((m) => {
            const len = (m.pct / 100) * C;
            const el = (
              <circle
                key={m.name}
                cx="45"
                cy="45"
                r={R}
                fill="none"
                stroke={m.colour}
                strokeWidth="11"
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 45 45)"
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="mock__donutMid">
          <b>8,682</b>
          <i>Total</i>
        </div>
      </div>
      <ul className="mock__legend">
        {MODELS.map((m) => (
          <li key={m.name}>
            <span style={{ background: m.colour }} />
            {m.name}
            <b>{m.pct}%</b>
          </li>
        ))}
      </ul>
    </>
  );
}

function Rows({ items }: { items: { name: string; meta?: string; when?: string; state?: string; value?: string }[] }) {
  return (
    <>
      {items.map((r) => (
        <div className="mock__dep" key={r.name}>
          <span className="mock__depIco">
            <Database width={12} height={12} />
          </span>
          <span className="mock__depB">
            <b>{r.name}</b>
            {r.meta ? <i>{r.meta}</i> : null}
          </span>
          {r.when ? <span className="mock__depWhen">{r.when}</span> : null}
          {r.value ? <span className="mock__depVal">{r.value}</span> : null}
          {r.state || r.when ? (
            <span className={`mock__ok ${r.state && r.state !== "Live" ? "is-mid" : ""}`}>
              <Check width={10} height={10} /> {r.state ?? "Success"}
            </span>
          ) : null}
        </div>
      ))}
    </>
  );
}

function Panel({ view }: { view: string }) {
  if (view === "analytics") {
    return (
      <>
        <div className="mock__tiles">
          {[
            { label: "Requests / min", value: "4,120", delta: "+6.4%" },
            { label: "p95 latency", value: "184 ms", delta: "−12 ms" },
            { label: "Error rate", value: "0.04%", delta: "−0.01%" },
            { label: "Cache hit", value: "94.2%", delta: "+1.8%" },
          ].map((t) => (
            <div className="mock__tile" key={t.label}>
              <p className="mock__tl">{t.label}</p>
              <p className="mock__tv">{t.value}</p>
              <span className="mock__delta">{t.delta}</span>
            </div>
          ))}
        </div>
        <div className="mock__panel">
          <div className="mock__ph">
            <b>Throughput</b>
            <span className="mock__chip">Last 12 hours</span>
          </div>
          <Chart id="analytics" />
        </div>
      </>
    );
  }

  if (view === "projects") {
    return (
      <div className="mock__panel">
        <div className="mock__ph">
          <b>All projects</b>
          <span className="mock__link">New project</span>
        </div>
        <Rows items={PROJECTS} />
      </div>
    );
  }

  if (view === "models") {
    return (
      <div className="mock__row">
        <div className="mock__panel">
          <div className="mock__ph">
            <b>Spend by model</b>
            <span className="mock__chip">This month</span>
          </div>
          <Chart id="overview" />
        </div>
        <div className="mock__panel">
          <div className="mock__ph">
            <b>AI Model Usage</b>
          </div>
          <Donut />
        </div>
      </div>
    );
  }

  if (view === "security") {
    return (
      <div className="mock__panel">
        <div className="mock__ph">
          <b>Controls</b>
          <span className="mock__chip">All passing</span>
        </div>
        <Rows items={CONTROLS.map((c) => ({ ...c, state: "Live" }))} />
      </div>
    );
  }

  if (view === "settings") {
    return (
      <div className="mock__panel">
        <div className="mock__ph">
          <b>Workspace defaults</b>
          <span className="mock__link">Edit</span>
        </div>
        <Rows items={SETTINGS} />
      </div>
    );
  }

  return (
    <>
      <div className="mock__tiles">
        {TILES.map((t) => (
          <div className="mock__tile" key={t.label}>
            <p className="mock__tl">{t.label}</p>
            <p className="mock__tv">{t.value}</p>
            <span className="mock__delta">{t.delta}</span>
          </div>
        ))}
      </div>
      <div className="mock__row">
        <div className="mock__panel">
          <div className="mock__ph">
            <b>System Performance</b>
            <span className="mock__chip">This Week</span>
          </div>
          <Chart id="overview" />
        </div>
        <div className="mock__panel">
          <div className="mock__ph">
            <b>AI Model Usage</b>
          </div>
          <Donut />
        </div>
      </div>
      <div className="mock__panel">
        <div className="mock__ph">
          <b>Recent Deployments</b>
          <span className="mock__link">View all deployments</span>
        </div>
        <Rows items={DEPLOYS} />
      </div>
    </>
  );
}

export function AppMock() {
  const [view, setView] = useState("overview");
  const head = HEAD[view];

  return (
    <div className="mock">
      <div className="mock__side">
        <div className="mock__brand">
          <LogoSquare size={21} id="mockmark" />
          <span className="mock__ring" />
        </div>

        {SIDE.map((s) => {
          const Ico = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              className={`mock__nav ${s.id === view ? "is-on" : ""}`}
              aria-pressed={s.id === view}
              onClick={() => setView(s.id)}
            >
              <Ico width={13} height={13} />
              <span>{s.label}</span>
            </button>
          );
        })}

        <div className="mock__user">
          <span className="mock__av">{OWNER.initials}</span>
          <span>
            <b>{OWNER.name}</b>
            <i>{OWNER.role}</i>
          </span>
        </div>
      </div>

      <div className="mock__main">
        <div className="mock__top">
          <div>
            <p className="mock__eyebrow">{SIDE.find((s) => s.id === view)?.label}</p>
            <h3 className="mock__hi">{head.title}</h3>
            <p className="mock__note">{head.note}</p>
          </div>
          <span className="mock__range">May 12 – May 18, 2026</span>
        </div>

        <Panel view={view} />
      </div>
    </div>
  );
}
