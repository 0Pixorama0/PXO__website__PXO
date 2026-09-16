import { Reveal } from "../Motion";
import { ArrowRight, Check } from "../Icons";
import { products, type Product } from "@/lib/content";

/* A small, abstract preview per product type. Markup rather than a
   screenshot, so it stays sharp and themes from the same tokens. */
function MiniMock({ variant }: { variant: Product["visual"] }) {
  if (variant === "phone") {
    return (
      <div className="pmini pmini--phone" aria-hidden="true">
        <div className="pmini__phone">
          <span className="pmini__notch" />
          <span className="pmini__line is-title" />
          <span className="pmini__line" />
          <span className="pmini__line is-short" />
          <span className="pmini__line" />
          <span className="pmini__chip" />
        </div>
      </div>
    );
  }

  if (variant === "check") {
    return (
      <div className="pmini pmini--check" aria-hidden="true">
        <div className="pmini__doc">
          <span className="pmini__line is-title" />
          {[0, 1, 2].map((i) => (
            <span className="pmini__check" key={i}>
              <i>
                <Check width={9} height={9} />
              </i>
              <span className="pmini__line" />
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pmini pmini--dash" aria-hidden="true">
      <span className="pmini__side" />
      <div className="pmini__body">
        <span className="pmini__line is-title" />
        <div className="pmini__tiles">
          <span />
          <span />
          <span />
        </div>
        <span className="pmini__chart">
          {/* the trend draws itself on a loop, with a dot riding the line */}
          <svg viewBox="0 0 120 46" preserveAspectRatio="none">
            <path
              className="pmini__area"
              d="M0 40 12 34 26 36 40 26 56 29 70 18 86 22 100 12 120 7 V46 H0 Z"
            />
            <path
              className="pmini__spark"
              pathLength={100}
              d="M0 40 12 34 26 36 40 26 56 29 70 18 86 22 100 12 120 7"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export function ProductGrid() {
  return (
    <section className="section tint" id="all-products">
      <div className="wrap">
        <Reveal className="head head--center">
          <span className="eyebrow eyebrow--center">Our products</span>
          <h2 className="h2">
            Built by us, <span className="gt">run by you.</span>
          </h2>
          <p className="lead">
            Products we are building in-house, held to the same engineering standard as everything
            we ship for clients.
          </p>
        </Reveal>

        <div className="pgrid">
          {products.map((p, i) => (
            <Reveal className="pcard" key={p.id} delay={(i % 3) * 80} as="article">
              <MiniMock variant={p.visual} />
              <div className="pcard__body">
                <div className="pcard__top">
                  <h3>{p.name}</h3>
                  <span className="chip">{p.status}</span>
                </div>
                <p className="pcard__tag">{p.tag}</p>
                <p className="pcard__blurb">{p.blurb}</p>
                <a href="/#contact" className="tlink">
                  Talk to us about {p.name} <ArrowRight className="arw" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
