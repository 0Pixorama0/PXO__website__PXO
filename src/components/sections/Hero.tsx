import { AppMock } from "../AppMock";
import { ArrowRight, Shield } from "../Icons";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="wrap wrap-wide hero__in">
        <div className="hero__left">

          <h1>
            We build <span className="gt">AI-powered</span> software that scales your business.
          </h1>

          <p className="hero__sub">
            Pixorama designs, builds, and operates cloud, AI, and security platforms that turn
            complex business goals into shipped, scalable software.
          </p>

          <div className="hero__cta">
            <a href="#contact" className="btn btn--brand">
              Book a discovery call <ArrowRight className="arw" />
            </a>
            <a href="#work" className="btn btn--ghost">
              View case studies <ArrowRight className="arw" />
            </a>
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__stage">
            <AppMock />

            <div className="hero__float hero__float--up">
              <span className="hero__float-ico">
                <Shield width={17} height={17} />
              </span>
              <div>
                <div className="hero__float-n">
                  99.98<span>%</span>
                </div>
                <div className="hero__float-l">SLA-backed uptime</div>
              </div>
            </div>

            <div className="hero__float hero__float--low">
              <span className="hero__float-ico is-ink">
                <Shield width={17} height={17} />
              </span>
              <div>
                <div className="hero__float-t">Enterprise Grade</div>
                <div className="hero__float-l">Security &amp; Compliance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
