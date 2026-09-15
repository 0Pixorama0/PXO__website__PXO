import { AppMock } from "../AppMock";
import { ArrowRight } from "../Icons";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />
      <div className="wrap wrap-wide hero__in">
        <div className="hero__left">
          <h1>
            We build <span className="gt">AI-powered</span> software that scales your business.
          </h1>

          <p className="hero__sub">
            From business idea to production-ready software.
            <br />
            We turn ideas into AI-powered software that scales.
          </p>

          <div className="hero__cta">
            <a href="#contact" className="btn btn--brand">
              Book a discovery call <ArrowRight className="arw" />
            </a>
            <a href="#capabilities" className="btn btn--ghost">
              See what we do <ArrowRight className="arw" />
            </a>
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__stage">
            <AppMock />
          </div>
        </div>
      </div>
    </section>
  );
}
