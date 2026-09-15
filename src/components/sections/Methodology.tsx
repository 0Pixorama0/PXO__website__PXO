import { Reveal, InView } from "../Motion";
import { method } from "@/lib/content";

export function Methodology() {
  return (
    <section className="section method" id="method">
      <div className="wrap">
        <Reveal as="div" className="head">
          <span className="eyebrow">How we work</span>
          <h2 className="h2">
            A delivery method built for <span className="gt">speed and certainty.</span>
          </h2>
          <p className="lead">
            Five disciplined phases take an engagement from ambiguity to a running, owned platform,
            with value shipped early and risk retired continuously.
          </p>
        </Reveal>

        <InView className="method__track">
          {/* Draws left to right on entry; each dot lights as the line reaches it. */}
          <div className="method__line" aria-hidden="true">
            <span />
          </div>
          <div className="method__steps">
            {method.map((m, i) => (
              <Reveal
                as="div"
                className="mstep"
                key={m.n}
                delay={i * 90}
                style={{ ["--i" as string]: i }}
              >
                <div className="mstep__dot">{m.n}</div>
                <div>
                  <h3 className="mstep__name">{m.name}</h3>
                  <p className="mstep__body">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </InView>

      </div>
    </section>
  );
}
