import { Reveal } from "../Motion";
import { Check, ShieldCheck } from "../Icons";
import { engagements } from "@/lib/content";

export function Engagement() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal as="div" className="head">
          <span className="eyebrow">How to work with us</span>
          <h2 className="h2">
            Flexible engagement, <span className="gt">fixed standard of quality.</span>
          </h2>
          <p className="lead">
            Choose the model that fits your stage and risk appetite. Each is staffed with senior
            people and run against clear, measurable outcomes.
          </p>
        </Reveal>

        <div className="eng__grid">
          {engagements.map((e, i) => (
            <Reveal as="div" className="engcard" key={e.name} delay={(i % 2) * 80}>
              <div className="engcard__top">
                <h3>{e.name}</h3>
                <span className="chip">{e.chip}</span>
              </div>
              <p className="engcard__body">{e.body}</p>
              <ul className="engcard__points">
                {e.points.map((p) => (
                  <li key={p}>
                    <Check />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal as="div" className="eng__note">
          <span className="eng__note-ico">
            <ShieldCheck width={22} height={22} />
          </span>
          <p>
            <b>Every model includes the Pixorama standard:</b> secure-by-design engineering,
            automated testing, observability, and full handover of code and documentation. No
            lock-in, no surprises.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
