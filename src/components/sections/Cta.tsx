import { Reveal } from "../Motion";
import { ArrowRight } from "../Icons";
import { site } from "@/lib/content";

export function Cta() {
  return (
    <section className="section--tight" style={{ paddingTop: 8 }}>
      <div className="wrap">
        <Reveal as="div" className="cta">
          <div className="cta__eyebrow">From idea to production</div>
          <h2>
            Have an idea? <u>We&apos;ll build it for you.</u>
          </h2>
          <p className="cta__sub">
            Sketch on a napkin or a full spec. Bring it to us and we&apos;ll turn it into shipped,
            scalable software. Fast, reliable, and secure.
          </p>
          <div className="cta__actions">
            <a href="#contact" className="btn btn--light">
              Let&apos;s talk <ArrowRight className="arw" />
            </a>
            <a href={`mailto:${site.email}`} className="btn btn--ghost">
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
