import s from "./itad.module.css";

/* AI ITAD product mock: one device mid-inspection. Illustration with sample
   data, decorative throughout. Animations start hidden and end visible, so
   with motion off the finished frame shows. */

const STEPS = [
  { t: "Serial & specs captured", d: "Model: Intel i7, 16GB RAM, 512GB SSD" },
  { t: "Data wipe verified", d: "NIST 800-88 compliant • 100% erased" },
  { t: "Certificate issued", d: "Certifying retired asset", cert: true },
];

export function ItadMock() {
  return (
    <div className={s.frame} aria-hidden="true">
      <div className={s.card}>
        <div className={s.head}>
          <LaptopScan />
          <div className={s.titles}>
            <b>Device Inspection</b>
            <small>Laptop · ThinkPad X1 Carbon · Serial #NX481029</small>
          </div>
          <span className={s.live}>
            <i />
            Live Inspection
          </span>
        </div>

        <div className={s.body}>
          <ol className={s.steps}>
            {STEPS.map((st, i) => (
              <li key={st.t} style={{ animationDelay: `${0.3 + i * 0.6}s` }}>
                <span className={s.dot}>{st.cert ? <Rosette /> : <Tick />}</span>
                <span className={s.txt}>
                  <b>{st.t}</b>
                  <small>{st.d}</small>
                </span>
                {st.cert && <Certificate />}
              </li>
            ))}
          </ol>

          <div className={s.scan}>
            <div className={s.screen}>
              <Wireframe />
              <span className={s.beam} />
              <i className={`${s.corner} ${s.tl}`} />
              <i className={`${s.corner} ${s.tr}`} />
              <i className={`${s.corner} ${s.bl}`} />
              <i className={`${s.corner} ${s.br}`} />
            </div>
            <p>
              <b>AI Scan:</b> Hardware &amp; Cosmetic grading: <em>Grade A</em>
            </p>
          </div>
        </div>

        <div className={s.foot}>
          <span>
            <svg viewBox="0 0 20 20" width="11" height="11">
              <path d="M10 2.5l6 2.5v4.5c0 4-2.6 6.8-6 8-3.4-1.2-6-4-6-8V5z" />
            </svg>
            ITAD Certified
          </span>
          <span>
            <svg viewBox="0 0 20 20" width="11" height="11">
              <path d="M5 2.5h7l3.5 3.5v11.5H5zM12 2.5V6h3.5M7.5 10h5M7.5 13h5" />
            </svg>
            Encrypted Chain of Custody
          </span>
          <span>
            <svg viewBox="0 0 20 20" width="11" height="11">
              <rect x="4.5" y="9" width="11" height="8.5" rx="2" />
              <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
            </svg>
            NIST compliant
          </span>
        </div>
      </div>
    </div>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12">
      <path d="M6 12.5l4 4 8-9" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Award rosette for the certificate step. */
function Rosette() {
  return (
    <svg viewBox="0 0 32 36" width="24" height="27">
      <path d="M10 22l-4 12 5-2.5 3 4 3-11zM22 22l4 12-5-2.5-3 4-3-11z" fill="#13a37a" />
      <path
        d="M16 2l3 2.2 3.7-.4 1.5 3.4 3.4 1.5-.4 3.7L29.4 15l-2.2 3 .4 3.7-3.4 1.5-1.5 3.4-3.7-.4L16 28.4l-3-2.2-3.7.4-1.5-3.4-3.4-1.5.4-3.7L2.6 15l2.2-3-.4-3.7 3.4-1.5 1.5-3.4 3.7.4z"
        fill="#20c08f"
      />
      <circle cx="16" cy="15.2" r="8.6" fill="#0f9a71" />
      <path d="M12 15.4l3 3 5.4-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Certificate() {
  return (
    <svg className={s.cert} viewBox="0 0 52 38" width="44" height="32">
      <rect x="1" y="1" width="50" height="36" rx="3" fill="#eef4fb" stroke="#9bb3cf" strokeWidth="1.2" />
      <rect x="4" y="4" width="44" height="30" rx="2" fill="none" stroke="#c6d4e5" strokeWidth=".8" />
      <path d="M14 10h24M17 14h18" stroke="#7d95b4" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 20h20M10 24h16" stroke="#b9c8da" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10 30c2-2 4 1 6-1s3 1 5 0" stroke="#5b6f8a" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="27" r="5.5" fill="#20c08f" />
      <path d="M37.6 27.2l1.6 1.6 3-3.2" stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Laptop with a small scanner head casting a green beam on it. */
function LaptopScan() {
  return (
    <svg className={s.hero} viewBox="0 0 84 64" width="62" height="47">
      <defs>
        <linearGradient id="itad-scr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a5568" />
          <stop offset="1" stopColor="#1a202c" />
        </linearGradient>
        <linearGradient id="itad-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3ee6a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#3ee6a8" stopOpacity=".05" />
        </linearGradient>
      </defs>
      {/* screen */}
      <path d="M14 14l40-4 4 30-40 4z" fill="#c4ccd6" />
      <path d="M17 17l34-3.4 3.3 24.6-34 3.4z" fill="url(#itad-scr)" />
      <path d="M17 17l34-3.4 1 7.6-34 3.4z" fill="#fff" opacity=".08" />
      {/* base */}
      <path d="M18 44l40-4 14 12-44 5z" fill="#dfe4ea" />
      <path d="M28 57l44-5v2.4L28 60z" fill="#a9b3bf" />
      <path d="M30 47l30-3 6 5-31 3.4z" fill="#c9d0d8" />
      {/* scanner head and beam */}
      <path d="M58 4h14l-2 7H60z" fill="#2d3748" />
      <rect x="61" y="1" width="8" height="4" rx="1.5" fill="#4a5568" />
      <path d="M61 11h8L44 40 30 30z" fill="url(#itad-beam)" />
      <circle cx="65" cy="9" r="1.4" fill="#3ee6a8" />
    </svg>
  );
}

/* Wireframe laptop on the AI scan screen. */
function Wireframe() {
  return (
    <svg className={s.wire} viewBox="0 0 120 80">
      <g fill="none" stroke="#3ee6a8" strokeLinejoin="round" className={s.draw}>
        <path pathLength={1} d="M30 14l52-6 6 40-52 6z" strokeWidth="1.2" />
        <path pathLength={1} d="M34 18l44-5 5 33-44 5z" strokeWidth=".6" opacity=".7" />
        <path pathLength={1} d="M36 54l52-6 18 16-56 7z" strokeWidth="1.2" />
        <path pathLength={1} d="M44 58l38-4.4 8 7-40 4.6z" strokeWidth=".6" opacity=".7" />
        <path pathLength={1} d="M50 71l56-7v3l-56 7z" strokeWidth=".8" opacity=".8" />
        <path pathLength={1} d="M12 26h10v8H12zM10 36h14" strokeWidth=".7" opacity=".55" />
      </g>
      {/* detection points, pinged as the scan line passes */}
      {(
        [
          [82, 8, 0.15],
          [56, 30, 0.45],
          [36, 54, 0.7],
          [92, 60, 0.85],
        ] as const
      ).map(([x, y, t]) => (
        <g key={`${x}-${y}`} className={s.hit} style={{ animationDelay: `${t * 2.8}s` }}>
          <circle cx={x} cy={y} r="4" fill="none" stroke="#3ee6a8" strokeWidth=".6" />
          <circle cx={x} cy={y} r="1.3" fill="#9dffd9" />
        </g>
      ))}
      <g stroke="#3ee6a8" strokeWidth=".4" opacity=".2">
        <path d="M0 20h120M0 40h120M0 60h120M20 0v80M40 0v80M60 0v80M80 0v80M100 0v80" />
      </g>
      <text x="104" y="74" fill="#3ee6a8" opacity=".55" fontSize="4" fontFamily="ui-monospace, monospace">
        AI SCAN
      </text>
    </svg>
  );
}
