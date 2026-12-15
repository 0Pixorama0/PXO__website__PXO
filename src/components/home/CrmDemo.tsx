"use client";

import { useMemo, useState, type ReactNode } from "react";
import { LogoMark } from "../Logo";
import c from "./crm.module.css";

/* Interactive PXO CRM demo for the products card. Every screen is sample
   data; nothing is fetched or saved. Sidebar switches screens, and each
   screen has one or two things to poke at. */

type View =
  | "Overview"
  | "Analytics"
  | "Leads"
  | "Campaign"
  | "Email Template"
  | "Quotation"
  | "Workflow"
  | "Projects"
  | "AI Models"
  | "Security"
  | "Settings";

const NAV: { v: View; d: string }[] = [
  { v: "Overview", d: "M3 5.5A1.5 1.5 0 0 1 4.5 4h11A1.5 1.5 0 0 1 17 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 14.5zM3 8h14" },
  { v: "Analytics", d: "M2.5 10.5h3l2-5 3.5 9 2-4h4.5" },
  { v: "Leads", d: "M7.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 16c.4-2.6 2.2-4 4.5-4s4.1 1.4 4.5 4M13 4.3a2.5 2.5 0 0 1 0 4.6M14.5 12c1.5.4 2.4 1.8 2.5 4" },
  { v: "Campaign", d: "M3.5 8v4h2.5l6 3.5v-11L6 8zM14.5 7.5a3 3 0 0 1 0 5" },
  { v: "Email Template", d: "M3 5h14v10H3zM3 5.5l7 5.5 7-5.5" },
  { v: "Quotation", d: "M5 2.5h7l3.5 3.5v11.5H5zM12 2.5V6h3.5M7.5 10h5M7.5 13h5" },
  { v: "Workflow", d: "M3 4h4v4H3zM13 12h4v4h-4zM5 8v3a1 1 0 0 0 1 1h7" },
  { v: "Projects", d: "M4 5c0-1 2.7-1.8 6-1.8s6 .8 6 1.8v10c0 1-2.7 1.8-6 1.8S4 16 4 15zM4 5c0 1 2.7 1.8 6 1.8S16 6 16 5M4 10c0 1 2.7 1.8 6 1.8s6-.8 6-1.8" },
  { v: "AI Models", d: "M6 6h8v8H6zM8 2.5V6M12 2.5V6M8 14v3.5M12 14v3.5M2.5 8H6M2.5 12H6M14 8h3.5M14 12h3.5" },
  { v: "Security", d: "M10 2.5l6 2.5v4.5c0 4-2.6 6.8-6 8-3.4-1.2-6-4-6-8V5zM7.5 10l2 2 3.5-3.5" },
  { v: "Settings", d: "M16 10a6 6 0 1 1-2-4.5M16 3.5v3h-3" },
];

function Icon({ d, size = 13 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrmDemo() {
  const [view, setView] = useState<View>("Overview");
  return (
    <div className={c.app} role="group" aria-label="PXO CRM interactive demo with sample data">
      <aside className={c.side}>
        <div className={c.brand}>
          <LogoMark size={34} id="crm-logo" />
        </div>
        <nav className={c.nav} aria-label="CRM demo sections">
          {NAV.map((n) => (
            <button
              key={n.v}
              type="button"
              className={c.navItem}
              aria-current={view === n.v ? "page" : undefined}
              onClick={() => setView(n.v)}
            >
              <Icon d={n.d} />
              {n.v}
            </button>
          ))}
        </nav>
        <div className={c.me}>
          <span className={c.meAv}>
            AR
            <i />
          </span>
          <span>
            <b>Ananya Rao</b>
            <small>Admin</small>
          </span>
        </div>
      </aside>
      <main className={c.main} key={view}>
        {view === "Overview" && <Overview />}
        {view === "Analytics" && <Analytics />}
        {view === "Leads" && <Leads />}
        {view === "Campaign" && <Campaigns />}
        {view === "Email Template" && <Templates />}
        {view === "Quotation" && <Quotes />}
        {view === "Workflow" && <Workflow />}
        {view === "Projects" && <Projects />}
        {view === "AI Models" && <Models />}
        {view === "Security" && <Toggles title="Security" items={SECURITY} />}
        {view === "Settings" && <Toggles title="Settings" items={SETTINGS} />}
      </main>
    </div>
  );
}

function Head({ eyebrow, title, sub, right }: { eyebrow: string; title: string; sub?: string; right?: ReactNode }) {
  return (
    <div className={c.head}>
      <div>
        <small>{eyebrow}</small>
        <h4>{title}</h4>
        {sub && <p>{sub}</p>}
      </div>
      {right}
    </div>
  );
}

/* ---------- Overview ---------- */

const RANGES = ["Dec 8 – Dec 14, 2026", "Dec 1 – Dec 7, 2026", "Nov 24 – Nov 30, 2026"];
const PERF = {
  Week: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], data: [62, 66, 61, 70, 68, 74, 79] },
  Month: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
    data: [48, 52, 50, 57, 55, 61, 60, 66, 64, 70, 73, 78],
  },
};
const MODELS = [
  { name: "Claude Opus 5", pct: 68, color: "#7C3AED" },
  { name: "Claude Sonnet 5", pct: 22, color: "#3730A3" },
  { name: "Others", pct: 10, color: "#C026D3" },
];

function Overview() {
  const [range, setRange] = useState(0);
  return (
    <>
      <Head
        eyebrow="Overview"
        title="Welcome back, Ananya"
        sub="Here's what's happening with your platform today."
        right={
          <button type="button" className={c.pill} onClick={() => setRange((r) => (r + 1) % RANGES.length)}>
            {RANGES[range]}
          </button>
        }
      />
      <div className={c.stats}>
        {[
          ["Active Users", ["12,458", "11,902", "11,377"][range], "+12.5%"],
          ["API Requests", ["128,672", "121,040", "109,515"][range], "+18.7%"],
          ["System Uptime", "99.98%", "+0.02%"],
          ["Active Projects", ["24", "23", "21"][range], "+4"],
        ].map(([l, v, d]) => (
          <div key={l} className={c.stat}>
            <small>{l}</small>
            <b>{v}</b>
            <em>{d}</em>
          </div>
        ))}
      </div>
      <div className={c.row}>
        <PerfChart />
        <Donut />
      </div>
      <div className={c.panel}>
        <div className={c.panelHead}>
          <b>Recent Deployments</b>
          <span className={c.link}>View all deployments</span>
        </div>
        {[
          ["Customer Insights Platform", "v2.4.0 · Production", "Dec 14"],
          ["AI Recommendation Engine", "v1.8.3 · Production", "Dec 13"],
          ["Workflow Automation System", "v3.2.1 · Staging", "Dec 12"],
        ].map(([n, v, d]) => (
          <div key={n} className={c.dep}>
            <span className={c.depIc}>
              <Icon d={NAV[7].d} size={10} />
            </span>
            <span className={c.grow}>
              <b>{n}</b>
              <small>{v}</small>
            </span>
            <small>{d}</small>
            <span className={c.ok}>✓ Success</span>
          </div>
        ))}
      </div>
    </>
  );
}

function PerfChart() {
  const [mode, setMode] = useState<"Week" | "Month">("Week");
  const [hover, setHover] = useState<number | null>(null);
  const { labels, data } = PERF[mode];
  const W = 200;
  const H = 70;
  const pts = useMemo(
    () => data.map((v, i) => [(i / (data.length - 1)) * W, H - ((v - 40) / 45) * H] as const),
    [data],
  );
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <div className={`${c.panel} ${c.grow}`}>
      <div className={c.panelHead}>
        <b>System Performance</b>
        <button type="button" className={c.pill} onClick={() => setMode((m) => (m === "Week" ? "Month" : "Week"))}>
          This {mode}
        </button>
      </div>
      <div className={c.chart}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setHover(Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)));
          }}
          onMouseLeave={() => setHover(null)}
        >
          <defs>
            <linearGradient id="crm-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7C3AED" stopOpacity=".35" />
              <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${W} ${H} L0 ${H}Z`} fill="url(#crm-area)" />
          <path d={line} fill="none" stroke="#7C3AED" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          {hover !== null && (
            <line x1={pts[hover][0]} x2={pts[hover][0]} y1="0" y2={H} stroke="#7C3AED" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
        {hover !== null && (
          <span
            className={c.tip}
            style={{ left: `${(pts[hover][0] / W) * 100}%`, top: `${(pts[hover][1] / H) * 100}%` }}
          >
            <b>{data[hover]}k req</b> {labels[hover]}
          </span>
        )}
      </div>
    </div>
  );
}

function Donut() {
  const [hi, setHi] = useState<number | null>(null);
  const R = 15.9155; // circumference 100
  let acc = 0;
  const cur = hi === null ? null : MODELS[hi];
  return (
    <div className={c.panel} style={{ width: "40%" }}>
      <div className={c.panelHead}>
        <b>AI Model Usage</b>
      </div>
      <div className={c.donut}>
        <svg viewBox="0 0 42 42">
          {MODELS.map((m, i) => {
            const off = 25 - acc;
            acc += m.pct;
            return (
              <circle
                key={m.name}
                cx="21"
                cy="21"
                r={R}
                fill="none"
                stroke={m.color}
                strokeWidth={hi === i ? 7 : 5.5}
                strokeDasharray={`${m.pct} ${100 - m.pct}`}
                strokeDashoffset={off}
                opacity={hi === null || hi === i ? 1 : 0.35}
                onMouseEnter={() => setHi(i)}
                onMouseLeave={() => setHi(null)}
                style={{ transition: "stroke-width .2s, opacity .2s", cursor: "pointer" }}
              />
            );
          })}
        </svg>
        <span className={c.donutMid}>
          <b>{cur ? `${cur.pct}%` : "8,682"}</b>
          <small>{cur ? cur.name.replace("Claude ", "") : "Total"}</small>
        </span>
      </div>
      <ul className={c.legend}>
        {MODELS.map((m, i) => (
          <li
            key={m.name}
            onMouseEnter={() => setHi(i)}
            onMouseLeave={() => setHi(null)}
            className={hi === i ? c.on : undefined}
          >
            <i style={{ background: m.color }} />
            {m.name}
            <span>{m.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Other screens ---------- */

function Analytics() {
  const src = [
    ["Website", 42],
    ["WhatsApp", 28],
    ["Referral", 17],
    ["LinkedIn", 9],
    ["Events", 4],
  ] as const;
  const [hi, setHi] = useState(0);
  return (
    <>
      <Head eyebrow="Analytics" title="Lead sources" sub="Where this month's 1,284 leads came from." />
      <div className={c.stats}>
        {[
          ["Conversion", "18.4%", "+2.1%"],
          ["Avg. deal", "₹2.4L", "+9%"],
          ["Sales cycle", "21 days", "−3 days"],
        ].map(([l, v, d]) => (
          <div key={l} className={c.stat}>
            <small>{l}</small>
            <b>{v}</b>
            <em>{d}</em>
          </div>
        ))}
      </div>
      <div className={c.panel}>
        <div className={c.bars}>
          {src.map(([n, v], i) => (
            <button
              type="button"
              key={n}
              className={`${c.bar} ${hi === i ? c.on : ""}`}
              onMouseEnter={() => setHi(i)}
              onFocus={() => setHi(i)}
            >
              <span style={{ height: `${(v / 42) * 100}%` }}>
                <b>{v}%</b>
              </span>
              <small>{n}</small>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

const LEADS = [
  ["Northwind Logistics", "Rahul Mehta", "New", "₹4.2L"],
  ["Bluebay Clinics", "Sara Thomas", "Qualified", "₹2.8L"],
  ["Harbor Retail", "Vikram Nair", "Proposal", "₹6.5L"],
  ["Kestrel Energy", "Meera Iyer", "Qualified", "₹9.1L"],
  ["Cedar Schools", "Arjun Das", "Won", "₹3.3L"],
  ["Orbit Foods", "Neha Kapoor", "New", "₹1.9L"],
] as const;
const STAGES = ["All", "New", "Qualified", "Proposal", "Won"] as const;

function Leads() {
  const [f, setF] = useState<(typeof STAGES)[number]>("All");
  const rows = LEADS.filter((l) => f === "All" || l[2] === f);
  return (
    <>
      <Head eyebrow="Leads" title="Pipeline" sub={`${rows.length} of ${LEADS.length} leads`} />
      <div className={c.chips}>
        {STAGES.map((s) => (
          <button key={s} type="button" className={c.chip} aria-pressed={f === s} onClick={() => setF(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className={c.panel}>
        {rows.map(([co, who, st, val]) => (
          <div key={co} className={c.dep}>
            <span className={c.initials}>{co.slice(0, 2)}</span>
            <span className={c.grow}>
              <b>{co}</b>
              <small>{who}</small>
            </span>
            <span className={c.stage} data-s={st}>
              {st}
            </span>
            <b className={c.val}>{val}</b>
          </div>
        ))}
      </div>
    </>
  );
}

function Campaigns() {
  const rows = [
    ["Year-end offer", "Email · 8,420 sent", 46],
    ["Clinic reactivation", "WhatsApp · 1,260 sent", 71],
    ["Webinar invite", "Email · 3,105 sent", 32],
    ["Referral push", "SMS · 2,040 sent", 24],
  ] as const;
  return (
    <>
      <Head eyebrow="Campaign" title="Active campaigns" sub="Open rate by campaign." />
      <div className={c.panel}>
        {rows.map(([n, m, p]) => (
          <div key={n} className={c.dep}>
            <span className={c.grow}>
              <b>{n}</b>
              <small>{m}</small>
            </span>
            <span className={c.meter}>
              <i style={{ width: `${p}%` }} />
            </span>
            <b className={c.val}>{p}%</b>
          </div>
        ))}
      </div>
    </>
  );
}

function Templates() {
  const [pick, setPick] = useState(0);
  const t = ["Welcome", "Follow-up", "Quote sent", "Renewal"];
  return (
    <>
      <Head eyebrow="Email Template" title="Templates" sub="Click a template to select it." />
      <div className={c.tpls}>
        {t.map((n, i) => (
          <button key={n} type="button" className={c.tpl} aria-pressed={pick === i} onClick={() => setPick(i)}>
            <span className={c.tplPrev}>
              <i style={{ width: "60%" }} />
              <i />
              <i style={{ width: "80%" }} />
              <i style={{ width: "40%" }} />
            </span>
            {n}
          </button>
        ))}
      </div>
    </>
  );
}

function Quotes() {
  const rows = [
    ["Q-1042", "Harbor Retail", "₹6.5L", "Sent"],
    ["Q-1041", "Kestrel Energy", "₹9.1L", "Draft"],
    ["Q-1039", "Cedar Schools", "₹3.3L", "Accepted"],
    ["Q-1036", "Bluebay Clinics", "₹2.8L", "Sent"],
  ];
  return (
    <>
      <Head eyebrow="Quotation" title="Quotes" sub="4 open · ₹21.7L total" />
      <div className={c.panel}>
        {rows.map(([id, co, v, st]) => (
          <div key={id} className={c.dep}>
            <span className={c.grow}>
              <b>{co}</b>
              <small>{id}</small>
            </span>
            <b className={c.val}>{v}</b>
            <span className={c.stage} data-s={st}>
              {st}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Workflow() {
  const [on, setOn] = useState(true);
  const steps = ["New lead arrives", "PXO AI qualifies it", "Assign to sales rep", "Send welcome email"];
  return (
    <>
      <Head
        eyebrow="Workflow"
        title="Lead intake"
        sub={on ? "Running · 312 runs this week" : "Paused"}
        right={<Switch on={on} set={setOn} label="Workflow running" />}
      />
      <div className={c.flow} data-on={on}>
        {steps.map((s, i) => (
          <div key={s} className={c.node}>
            <span>{i + 1}</span>
            {s}
          </div>
        ))}
      </div>
    </>
  );
}

function Projects() {
  const rows = [
    ["Customer Insights Platform", 82],
    ["AI Recommendation Engine", 64],
    ["Workflow Automation System", 45],
    ["Partner Portal", 28],
  ] as const;
  return (
    <>
      <Head eyebrow="Projects" title="24 active projects" sub="Progress on the four largest." />
      <div className={c.panel}>
        {rows.map(([n, p]) => (
          <div key={n} className={c.dep}>
            <span className={c.grow}>
              <b>{n}</b>
            </span>
            <span className={c.meter}>
              <i style={{ width: `${p}%` }} />
            </span>
            <b className={c.val}>{p}%</b>
          </div>
        ))}
      </div>
    </>
  );
}

function Models() {
  return (
    <>
      <Head eyebrow="AI Models" title="Model usage" sub="8,682 calls this week." />
      <div className={c.panel}>
        {MODELS.map((m) => (
          <div key={m.name} className={c.dep}>
            <i className={c.sw} style={{ background: m.color }} />
            <span className={c.grow}>
              <b>{m.name}</b>
            </span>
            <span className={c.meter}>
              <i style={{ width: `${m.pct}%`, background: m.color }} />
            </span>
            <b className={c.val}>{m.pct}%</b>
          </div>
        ))}
      </div>
    </>
  );
}

const SECURITY = [
  ["Two-factor sign-in", true],
  ["Single sign-on (SSO)", true],
  ["IP allow-list", false],
  ["Audit log export", true],
] as const;
const SETTINGS = [
  ["Email notifications", true],
  ["Daily summary", false],
  ["Dark mode", false],
  ["Auto-assign leads", true],
] as const;

function Toggles({ title, items }: { title: string; items: readonly (readonly [string, boolean])[] }) {
  const [state, setState] = useState(() => items.map(([, v]) => v));
  return (
    <>
      <Head eyebrow={title} title={title} sub={`${state.filter(Boolean).length} of ${items.length} enabled`} />
      <div className={c.panel}>
        {items.map(([n], i) => (
          <div key={n} className={c.dep}>
            <span className={c.grow}>
              <b>{n}</b>
            </span>
            <Switch
              on={state[i]}
              label={n}
              set={(v) => setState((s) => s.map((x, j) => (j === i ? v : x)))}
            />
          </div>
        ))}
      </div>
    </>
  );
}

function Switch({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={c.switch} onClick={() => set(!on)}>
      <i />
    </button>
  );
}
