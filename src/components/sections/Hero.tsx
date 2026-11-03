import { GlassHero } from "../three/GlassHero";
import { ArrowRight } from "../Icons";

export function Hero() {
  return (
    <section className="ghero-sec" id="top">
      <div className="wrap wrap-wide ghero-sec__in">
        <div className="ghero-sec__copy">
          <span className="gchip">
            <i className="gchip__dot" />
            AI-powered software
          </span>

          <h1 className="ghero-sec__h1">
            <span className="ghero-sec__line">We build</span>
            <span className="ghero-sec__line">
              <em className="gt">AI-powered</em> software
            </span>
            <span className="ghero-sec__line ghero-sec__line--light">that scales your business.</span>
          </h1>

          <p className="ghero-sec__sub">
            From business idea to production-ready software. We design, build and run the systems your
            company depends on.
          </p>

          <div className="ghero-sec__cta">
            <a href="#contact" className="gbtn gbtn--brand">
              Book a discovery call <ArrowRight className="arw" />
            </a>
            <a href="#capabilities" className="gbtn gbtn--glass">
              See what we do <ArrowRight className="arw" />
            </a>
          </div>
        </div>

        <div className="ghero-sec__stage">
          <GlassHero />
        </div>
      </div>
    </section>
  );
}
