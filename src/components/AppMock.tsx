"use client";

/* ============================================================
   The product mock that carries the hero and the /products page.

   Built as markup rather than a screenshot: it stays sharp on any
   display, themes from the same tokens as the rest of the site,
   costs nothing to load, and — because it is real DOM — the sidebar
   actually works.

   Every screen composes a different layout (bars, cards, a flow,
   toggles, charts) so clicking through feels like a real product
   rather than one template repeated eleven times.
   ============================================================ */

import { useState } from "react";
import { LogoSquare } from "./Logo";
import {
  Activity,
  Check,
  Cpu,
  Database,
  FileText,
  Flow,
  Mail,
  Megaphone,
  Refresh,
  Shield,
  Users,
  Window,
} from "./Icons";

const OWNER = { name: "Ananya Rao", first: "Ananya", role: "Admin", initials: "AR" };

/* Illustrated avatar for the demo owner. Inline SVG so it stays crisp at
   22px and themes with the mock; the eyes blink on a slow loop. */
function GirlAvatar() {
  return (
    <span className="mock__av mock__av--art" role="img" aria-label={OWNER.name}>
      <svg viewBox="0 0 40 40" width="100%" height="100%">
        <defs>
          <linearGradient id="avBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ece7ff" />
            <stop offset="1" stopColor="#d9cdfd" />
          </linearGradient>
          <clipPath id="avClip">
            <circle cx="20" cy="20" r="20" />
          </clipPath>
        </defs>
        <g clipPath="url(#avClip)">
          <rect width="40" height="40" fill="url(#avBg)" />
          {/* hair, back layer */}
          <path d="M8.5 23c0-9.5 5-16 11.5-16s11.5 6.5 11.5 16v13h-23z" fill="#3a2418" />
          {/* top */}
          <path d="M5 41c1.2-7.5 7.2-11 15-11s13.8 3.5 15 11z" fill="#7c3aed" />
          <path d="M16.5 30.2c1 1.6 2.2 2.4 3.5 2.4s2.5-.8 3.5-2.4" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" />
          {/* neck */}
          <rect x="17" y="24" width="6" height="7" rx="2.5" fill="#e2a780" />
          {/* face */}
          <ellipse cx="20" cy="19.2" rx="7.1" ry="8" fill="#f3c6a3" />
          {/* earrings */}
          <circle cx="12.8" cy="22" r=".9" fill="#f5b83d" />
          <circle cx="27.2" cy="22" r=".9" fill="#f5b83d" />
          {/* fringe */}
          <path d="M12.6 17.6c.6-6.2 4.4-9.6 8-9.6 4.4 0 7.4 3.6 7.1 9-3.3-.9-6.4-3-7.9-5.8-1.5 3-3.9 5.2-7.2 6.4z" fill="#3a2418" />
          {/* eyes (blink) */}
          <g className="mock__av-eyes" fill="#2a1a12">
            <ellipse cx="17.2" cy="19.8" rx="1" ry="1.15" />
            <ellipse cx="22.8" cy="19.8" rx="1" ry="1.15" />
          </g>
          {/* cheeks + smile */}
          <circle cx="15.4" cy="22.6" r="1.3" fill="#f59a9a" opacity=".45" />
          <circle cx="24.6" cy="22.6" r="1.3" fill="#f59a9a" opacity=".45" />
          <path d="M18.1 23.3c1.1 1 2.7 1 3.8 0" fill="none" stroke="#b25e45" strokeWidth=".85" strokeLinecap="round" />
        </g>
      </svg>
    </span>
  );
}

const SIDE = [
  { id: "overview", label: "Overview", icon: Window },
  { id: "analytics", label: "Analytics", icon: Activity },
  { id: "leads", label: "Leads", icon: Users },
  { id: "campaign", label: "Campaign", icon: Megaphone },
  { id: "email", label: "Email Template", icon: Mail },
  { id: "quotation", label: "Quotation", icon: FileText },
  { id: "workflow", label: "Workflow", icon: Flow },
  { id: "projects", label: "Projects", icon: Database },
  { id: "models", label: "AI Models", icon: Cpu },
  { id: "security", label: "Security", icon: Shield },
  { id: "settings", label: "Settings", icon: Refresh },
];

const HEAD: Record<string, { title: string; note: string }> = {
  overview: { title: `Welcome back, ${OWNER.first}`, note: "Here’s what’s happening with your platform today." },
  analytics: { title: "Analytics", note: "Traffic, latency and error rate across every service." },
  leads: { title: "Leads", note: "Your pipeline from first touch to closed-won." },
  campaign: { title: "Campaigns", note: "Every campaign in flight, and how it’s performing." },
  email: { title: "Email Templates", note: "Reusable templates and how they’re landing." },
  quotation: { title: "Quotations", note: "Quotes sent, accepted, and awaiting a decision." },
  workflow: { title: "Workflows", note: "Automations doing the repetitive work for you." },
  projects: { title: "Projects", note: "Everything currently building, staging or live." },
  models: { title: "AI Models", note: "Which models answer, and what they cost to run." },
  security: { title: "Security", note: "Posture, controls and the last audit result." },
  settings: { title: "Settings", note: "Workspace defaults applied to every project." },
};

type Tile = { label: string; value: string; delta?: string };
type Row = { name: string; meta?: string; when?: string; state?: string; value?: string };
type Bar = { name: string; pct: number; value: string };
type Card = { title: string; meta: string; tag: string; pct?: number };

const TILES: Record<string, Tile[]> = {
  overview: [
    { label: "Active Users", value: "12,458", delta: "+12.5%" },
    { label: "API Requests", value: "128,672", delta: "+18.7%" },
    { label: "System Uptime", value: "99.98%", delta: "+0.02%" },
    { label: "Active Projects", value: "24", delta: "+4" },
  ],
  analytics: [
    { label: "Requests / min", value: "4,120", delta: "+6.4%" },
    { label: "p95 latency", value: "184 ms", delta: "−12 ms" },
    { label: "Error rate", value: "0.04%", delta: "−0.01%" },
    { label: "Cache hit", value: "94.2%", delta: "+1.8%" },
  ],
  leads: [
    { label: "New leads", value: "342", delta: "+18%" },
    { label: "Qualified", value: "128", delta: "+11%" },
    { label: "Win rate", value: "24%", delta: "+3%" },
    { label: "Pipeline", value: "$1.2M", delta: "+15%" },
  ],
  campaign: [
    { label: "Active", value: "8", delta: "+2" },
    { label: "Reach", value: "248K", delta: "+14%" },
    { label: "Click-through", value: "4.6%", delta: "+0.5%" },
    { label: "Conversions", value: "1,204", delta: "+9%" },
  ],
  email: [
    { label: "Templates", value: "24", delta: "+3" },
    { label: "Avg. open", value: "41%", delta: "+2.4%" },
    { label: "Avg. click", value: "6.2%", delta: "+0.8%" },
    { label: "Sent (30d)", value: "128K", delta: "+12%" },
  ],
  quotation: [
    { label: "Open quotes", value: "18", delta: "+4" },
    { label: "Sent (30d)", value: "46", delta: "+9%" },
    { label: "Accepted", value: "62%", delta: "+5%" },
    { label: "Value", value: "$684K", delta: "+12%" },
  ],
  workflow: [
    { label: "Active", value: "12", delta: "+3" },
    { label: "Runs today", value: "3,480", delta: "+7%" },
    { label: "Success", value: "99.2%", delta: "+0.3%" },
    { label: "Time saved", value: "320h", delta: "+22%" },
  ],
  projects: [
    { label: "Total", value: "24", delta: "+4" },
    { label: "Live", value: "16" },
    { label: "Staging", value: "5" },
    { label: "Build", value: "3" },
  ],
  models: [
    { label: "Requests", value: "8,682", delta: "+6%" },
    { label: "Avg latency", value: "420 ms", delta: "−18 ms" },
    { label: "Cost MTD", value: "$3,240", delta: "−12%" },
    { label: "Cache hit", value: "71%", delta: "+3%" },
  ],
  security: [
    { label: "Posture score", value: "96" },
    { label: "Open findings", value: "0" },
    { label: "MFA coverage", value: "100%" },
    { label: "Last audit", value: "Feb ’26" },
  ],
};

const MODELS = [
  { name: "Claude Opus 5", pct: 68, colour: "var(--violet)" },
  { name: "Claude Sonnet 5", pct: 22, colour: "var(--blue)" },
  { name: "Others", pct: 10, colour: "var(--magenta)" },
];

const DEPLOYS: Row[] = [
  { name: "Customer Insights Platform", meta: "v2.4.0 · Production", when: "May 18, 2026" },
  { name: "AI Recommendation Engine", meta: "v1.8.3 · Production", when: "May 17, 2026" },
  { name: "Workflow Automation System", meta: "v3.2.1 · Staging", when: "May 16, 2026" },
];

const CONTROLS: Row[] = [
  { name: "SOC 2 Type II", meta: "Audited Feb 2026 · no exceptions", state: "Passing" },
  { name: "Encryption at rest", meta: "AES-256-GCM across all stores", state: "Passing" },
  { name: "SSO and SCIM", meta: "Okta, Entra ID, Google Workspace", state: "Passing" },
];

const SETTINGS: Row[] = [
  { name: "Default region", value: "eu-west-1" },
  { name: "Log retention", value: "90 days" },
];

const LEADS: Row[] = [
  { name: "Northwind Traders", meta: "Website · Priya S.", state: "Qualified" },
  { name: "Globex Ltd", meta: "LinkedIn · Priya S.", state: "Won" },
  { name: "Acme Corp", meta: "Referral · Dev M.", state: "New" },
];

const CAMPAIGNS: Row[] = [
  { name: "Spring Product Launch", meta: "Email · 42,800 sent", state: "Live" },
  { name: "Webinar: Scaling AI", meta: "LinkedIn + Email", state: "Live" },
  { name: "Q3 Nurture Sequence", meta: "Multi-channel", state: "Scheduled" },
];

const QUOTES: Row[] = [
  { name: "#1042 · Acme Corp", meta: "Valid to Jun 30", value: "$48,000", state: "Sent" },
  { name: "#1041 · Globex Ltd", meta: "Signed May 14", value: "$126,000", state: "Accepted" },
  { name: "#1039 · Initech", meta: "Awaiting review", value: "$32,500", state: "Draft" },
];

const WORKFLOWS: Row[] = [
  { name: "Trial onboarding", meta: "Signup → 5-email drip", state: "Active" },
  { name: "Quote follow-up", meta: "Quote sent → reminder in 3 days", state: "Active" },
  { name: "Churn-risk alert", meta: "Usage drop → notify CSM", state: "Paused" },
];

/* Bars give stages, splits and coverage one shared visual language. */
const PIPELINE: Bar[] = [
  { name: "New", pct: 100, value: "342" },
  { name: "Qualified", pct: 37, value: "128" },
  { name: "Proposal", pct: 21, value: "72" },
  { name: "Won", pct: 9, value: "31" },
];

const REGIONS: Bar[] = [
  { name: "Europe", pct: 44, value: "44%" },
  { name: "North America", pct: 31, value: "31%" },
  { name: "Asia-Pacific", pct: 18, value: "18%" },
  { name: "Other", pct: 7, value: "7%" },
];

const QUOTE_SPLIT: Bar[] = [
  { name: "Accepted", pct: 62, value: "29" },
  { name: "Sent", pct: 26, value: "12" },
  { name: "Draft", pct: 12, value: "5" },
];

const COVERAGE: Bar[] = [
  { name: "MFA enrolment", pct: 100, value: "100%" },
  { name: "Encrypted stores", pct: 100, value: "100%" },
  { name: "Patch currency", pct: 96, value: "96%" },
  { name: "Access reviews", pct: 92, value: "92%" },
];

const TEMPLATE_CARDS: Card[] = [
  { title: "Welcome & Onboarding", meta: "46% open · 8.2% click", tag: "Lifecycle" },
  { title: "Product Announcement", meta: "38% open · 5.1% click", tag: "Broadcast" },
  { title: "Quote & Proposal", meta: "52% open · 11% click", tag: "Sales" },
  { title: "Re-engagement", meta: "29% open · 4.4% click", tag: "Winback" },
];

const PROJECT_CARDS: Card[] = [
  { title: "Customer Insights", meta: "12 services · AWS", tag: "Live", pct: 82 },
  { title: "AI Recommendations", meta: "6 services · GCP", tag: "Live", pct: 74 },
  { title: "Workflow Automation", meta: "9 services · Azure", tag: "Staging", pct: 48 },
  { title: "Partner Billing", meta: "4 services · AWS", tag: "Build", pct: 21 },
];

const FLOW_STEPS = [
  { name: "Trigger", note: "New lead" },
  { name: "Enrich", note: "Company data" },
  { name: "Assign", note: "Round-robin" },
  { name: "Notify", note: "Slack + email" },
];

const TOGGLES = [
  { name: "Two-reviewer approval", on: true },
  { name: "Cost-aware model routing", on: true },
  { name: "Auto-scale staging", on: false },
];

/* States that read as positive get the green badge; everything else is amber. */
const POSITIVE = ["Live", "Active", "Won", "Accepted", "Passing", "Success", "Done"];

/* Drawn once rather than randomised, so the marketing shot is identical
   on every render. */
const SERIES: Record<string, number[]> = {
  overview: [38, 44, 41, 52, 47, 58, 54, 63, 59, 71, 66, 78],
  analytics: [62, 55, 68, 61, 74, 66, 79, 71, 83, 76, 88, 81],
  campaign: [30, 42, 38, 55, 60, 52, 68, 64, 75, 82, 78, 90],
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

function PanelHead({ title, chip, cta }: { title: string; chip?: string; cta?: string }) {
  return (
    <div className="mock__ph">
      <b>{title}</b>
      {chip ? <span className="mock__chip">{chip}</span> : null}
      {cta ? <span className="mock__link">{cta}</span> : null}
    </div>
  );
}

function Tiles({ items }: { items: Tile[] }) {
  return (
    <div className="mock__tiles">
      {items.map((t) => (
        <div className="mock__tile" key={t.label}>
          <p className="mock__tl">{t.label}</p>
          <p className="mock__tv">{t.value}</p>
          {t.delta ? <span className="mock__delta">{t.delta}</span> : null}
        </div>
      ))}
    </div>
  );
}

function Rows({ items }: { items: Row[] }) {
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
            <span className={`mock__ok ${r.state && !POSITIVE.includes(r.state) ? "is-mid" : ""}`}>
              <Check width={10} height={10} /> {r.state ?? "Success"}
            </span>
          ) : null}
        </div>
      ))}
    </>
  );
}

function Bars({ title, chip, items }: { title: string; chip?: string; items: Bar[] }) {
  return (
    <div className="mock__panel">
      <PanelHead title={title} chip={chip} />
      <div className="mock__bars">
        {items.map((b) => (
          <div className="mock__bar" key={b.name}>
            <span className="mock__barL">{b.name}</span>
            <span className="mock__barT">
              <span className="mock__barF" style={{ width: `${b.pct}%` }} />
            </span>
            <span className="mock__barV">{b.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cards({ title, cta, items }: { title: string; cta?: string; items: Card[] }) {
  return (
    <div className="mock__panel">
      <PanelHead title={title} cta={cta} />
      <div className="mock__cards">
        {items.map((c) => (
          <div className="mock__card" key={c.title}>
            <div className="mock__cardTop">
              <b>{c.title}</b>
              <span className="mock__tag">{c.tag}</span>
            </div>
            <i>{c.meta}</i>
            {typeof c.pct === "number" ? (
              <span className="mock__barT">
                <span className="mock__barF" style={{ width: `${c.pct}%` }} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function Steps({ title, chip }: { title: string; chip?: string }) {
  return (
    <div className="mock__panel">
      <PanelHead title={title} chip={chip} />
      <div className="mock__steps">
        {FLOW_STEPS.map((s, i) => (
          <div className="mock__step" key={s.name}>
            <span className="mock__stepN">{i + 1}</span>
            <b>{s.name}</b>
            <i>{s.note}</i>
          </div>
        ))}
      </div>
    </div>
  );
}

function Switches({ title, cta }: { title: string; cta?: string }) {
  return (
    <div className="mock__panel">
      <PanelHead title={title} cta={cta} />
      {TOGGLES.map((t) => (
        <div className="mock__tog" key={t.name}>
          <span>{t.name}</span>
          <span className={`mock__sw ${t.on ? "is-on" : ""}`}>
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

function ListPanel({ title, cta, items }: { title: string; cta: string; items: Row[] }) {
  return (
    <div className="mock__panel">
      <PanelHead title={title} cta={cta} />
      <Rows items={items} />
    </div>
  );
}

function Panel({ view }: { view: string }) {
  switch (view) {
    case "analytics":
      return (
        <>
          <Tiles items={TILES.analytics} />
          <div className="mock__panel">
            <PanelHead title="Throughput" chip="Last 12 hours" />
            <Chart id="analytics" />
          </div>
          <Bars title="Traffic by region" chip="This week" items={REGIONS} />
        </>
      );

    case "leads":
      return (
        <>
          <Tiles items={TILES.leads} />
          <Bars title="Pipeline by stage" chip="This quarter" items={PIPELINE} />
          <ListPanel title="Recent leads" cta="Add lead" items={LEADS} />
        </>
      );

    case "campaign":
      return (
        <>
          <Tiles items={TILES.campaign} />
          <div className="mock__panel">
            <PanelHead title="Performance" chip="This quarter" />
            <Chart id="campaign" />
          </div>
          <ListPanel title="Active campaigns" cta="New campaign" items={CAMPAIGNS} />
        </>
      );

    case "email":
      return (
        <>
          <Tiles items={TILES.email} />
          <Cards title="Templates" cta="New template" items={TEMPLATE_CARDS} />
        </>
      );

    case "projects":
      return (
        <>
          <Tiles items={TILES.projects} />
          <Cards title="All projects" cta="New project" items={PROJECT_CARDS} />
        </>
      );

    case "quotation":
      return (
        <>
          <Tiles items={TILES.quotation} />
          <Bars title="Status split" chip="Last 30 days" items={QUOTE_SPLIT} />
          <ListPanel title="Recent quotations" cta="New quote" items={QUOTES} />
        </>
      );

    case "workflow":
      return (
        <>
          <Tiles items={TILES.workflow} />
          <Steps title="Lead → CRM sync" chip="Most used" />
          <ListPanel title="Automations" cta="New workflow" items={WORKFLOWS} />
        </>
      );

    case "models":
      return (
        <>
          <Tiles items={TILES.models} />
          <div className="mock__row">
            <div className="mock__panel">
              <PanelHead title="Spend by model" chip="This month" />
              <Chart id="overview" />
            </div>
            <div className="mock__panel">
              <PanelHead title="Model usage" />
              <Donut />
            </div>
          </div>
        </>
      );

    case "security":
      return (
        <>
          <Tiles items={TILES.security} />
          <Bars title="Control coverage" chip="All passing" items={COVERAGE} />
          <ListPanel title="Controls" cta="View audit" items={CONTROLS} />
        </>
      );

    case "settings":
      return (
        <>
          <Switches title="Workspace policy" cta="Edit" />
          <ListPanel title="Defaults" cta="Manage" items={SETTINGS} />
        </>
      );

    default:
      return (
        <>
          <Tiles items={TILES.overview} />
          <div className="mock__row">
            <div className="mock__panel">
              <PanelHead title="System Performance" chip="This Week" />
              <Chart id="overview" />
            </div>
            <div className="mock__panel">
              <PanelHead title="AI Model Usage" />
              <Donut />
            </div>
          </div>
          <ListPanel title="Recent Deployments" cta="View all deployments" items={DEPLOYS} />
        </>
      );
  }
}

export function AppMock() {
  const [view, setView] = useState("overview");
  const head = HEAD[view];

  return (
    /* aria-hidden + tabIndex=-1 on every control: mouse users can click
       through the demo, but it stays out of the tab order and screen
       readers, same as before — it's illustrative, not a real dashboard. */
    <div className="mock" aria-hidden="true">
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
              tabIndex={-1}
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
          <GirlAvatar />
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
            <p className="mock__hi">{head.title}</p>
            <p className="mock__note">{head.note}</p>
          </div>
          <span className="mock__range">May 12 – May 18, 2026</span>
        </div>

        <Panel view={view} />
      </div>
    </div>
  );
}
