import Image from "next/image";
import { Reveal } from "../Motion";
import { clients, testimonials } from "@/lib/content";

const initials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .filter((c) => /[A-Za-z]/.test(c))
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function Testimonial() {
  /* One real quote reads stronger than three invented ones. When more clients
     send their own words this becomes a grid again. */
  const single = testimonials.length === 1;

  return (
    <section className="section tint testimonials">
      <div className="wrap">
        <Reveal className="head head--center">
          <span className="eyebrow eyebrow--center">Client voice</span>
          <h2 className="h2">
            In their <span className="gt">own words.</span>
          </h2>
        </Reveal>

        <div className={single ? "tsolo" : "tcards"}>
          {testimonials.map((t, i) => (
            <Reveal
              className={single ? "tsolo__card" : "tcard"}
              key={t.name}
              delay={i * 90}
              as="figure"
            >
              <div className="tcard__stars" aria-hidden="true">
                ★★★★★
              </div>
              <blockquote className={single ? "tsolo__quote" : "tcard__quote"}>
                {t.quote}
              </blockquote>
              <figcaption className="tcard__by">
                <span
                  className="tcard__av"
                  style={{ background: "linear-gradient(135deg,#3a33c9,#7c3aed)" }}
                >
                  {initials(t.name)}
                </span>
                <span>
                  <span className="tcard__name">{t.name}</span>
                  <span className="tcard__role">
                    {t.role}
                    {t.site ? ` · ${t.site}` : ""}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="clients" as="div">
          <p className="clients__l">Recent clients</p>
          <div className="clients__row">
            {clients.map((c) => (
              <div className="client" key={c.name}>
                {c.logo ? (
                  <span className="client__logo">
                    <Image
                      src={c.logo}
                      alt={c.name}
                      width={132}
                      height={30}
                      style={{ objectFit: "contain", width: "auto", height: "26px" }}
                    />
                  </span>
                ) : (
                  <span className="client__word">{c.name}</span>
                )}
                <span className="client__work">{c.work}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
