import { Reveal, CountUp } from "../Motion";
import { positioningStats, site } from "@/lib/content";

export function Positioning() {
  return (
    <section className="section" id="company">
      <div className="wrap">
        <div className="pos">
          <div>
            <Reveal as="div">
              <span className="eyebrow">Who we are</span>
            </Reveal>
            <Reveal as="p" className="pos__quote" delay={60}>
              “{site.promise}” We compress the distance between an ambitious idea and{" "}
              <span className="gt">production-grade software.</span>
            </Reveal>
            <Reveal as="div" className="pos__body" delay={120}>
              <p>
                Pixorama is an engineering-led technology firm. Our architects, engineers, and
                strategists partner with enterprises to modernise platforms, embed intelligence into
                products, and protect the systems that run the business.
              </p>
              <p>
                We are deliberately small and senior. Every engagement is led by people who have
                designed, shipped, and operated software at scale, so decisions are made with
                production reality in mind, not slideware.
              </p>
            </Reveal>
          </div>

          <Reveal as="div" className="pos__aside" delay={160}>
            {positioningStats.map((s) => (
              <div className="pstat" key={s.label}>
                <div className="pstat__n">
                  <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="pstat__l">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
