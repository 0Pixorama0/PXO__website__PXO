import { Reveal, InView, CountUp } from "../Motion";
import { impactStats, engagementMix } from "@/lib/content";

export function Impact() {
  return (
    <section className="section on-dark impact">
      <div
        className="impact__glow"
        style={{ width: 420, height: 420, right: "-120px", top: "-80px", background: "radial-gradient(circle,#7c3aed,transparent 70%)", opacity: 0.4 }}
      />
      <div
        className="impact__glow"
        style={{ width: 380, height: 380, left: "-120px", bottom: "-100px", background: "radial-gradient(circle,#18bccf,transparent 70%)", opacity: 0.28 }}
      />
      <div className="wrap" style={{ position: "relative" }}>
        <Reveal as="div" className="head">
          <span className="eyebrow">By the numbers</span>
          <h2 className="h2">
            Measured in outcomes, <span className="gt">not hours.</span>
          </h2>
          <p className="lead">
            A snapshot of the value our engagements typically create. Figures are representative of
            recent work and confirmed per engagement.
          </p>
        </Reveal>

        <div className="impact__num">
          {impactStats.map((s) => (
            <div className="istat" key={s.label}>
              <div className="istat__n">
                <CountUp value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="istat__l">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="impact__row">
          <InView className="icard icard--donut">
            <svg width={104} height={104} viewBox="0 0 42 42" aria-hidden="true">
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="4.4" />
              <circle
                cx="21"
                cy="21"
                r="15.9"
                fill="none"
                stroke="url(#dg)"
                strokeWidth="4.4"
                strokeDasharray="92 100"
                strokeDashoffset="25"
                strokeLinecap="round"
                transform="rotate(-90 21 21)"
              />
              <defs>
                <linearGradient id="dg" x1="0" y1="0" x2="42" y2="42">
                  <stop stopColor="#5b54e8" />
                  <stop offset="1" stopColor="#b23fc9" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div className="donut__n">
                <CountUp value={92} suffix="%" />
              </div>
              <div className="donut__l">Of clients expand scope after the first engagement</div>
            </div>
          </InView>

          <InView className="icard">
            <div className="mix__label">Engagement mix</div>
            {engagementMix.map((m) => (
              <div className="mixrow" key={m.label}>
                <span className="mixrow__name">{m.label}</span>
                <span className="mixrow__bar">
                  <span style={{ ["--p" as string]: m.pct / 100 }} />
                </span>
                <span className="mixrow__pct">{m.pct}%</span>
              </div>
            ))}
          </InView>
        </div>
      </div>
    </section>
  );
}
