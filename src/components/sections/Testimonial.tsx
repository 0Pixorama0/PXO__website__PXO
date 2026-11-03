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
  return (
    <section className="section tint tvoice" id="clients">
      <div className="wrap">
        <div className="tvoice__in">
          {/* The heading holds the left rail rather than sitting centred, so the
              quote reads as an editorial pull-out instead of another card. */}
          <Reveal className="tvoice__aside" as="div">
            <span className="eyebrow">Client voice</span>
            <h2 className="h2 tvoice__h">
              In their <span className="gt">own words.</span>
            </h2>
            <p className="tvoice__note">
              We publish only what clients have written themselves. Nothing here is
              drafted on their behalf.
            </p>
            <div className="tvoice__rating">
              <span className="tvoice__stars" aria-hidden="true">
                ★★★★★
              </span>
              <span className="tvoice__rnum">
                4.9<i>/5</i>
              </span>
              <span className="tvoice__rlab">Average client rating</span>
            </div>
          </Reveal>

          <Reveal className="tvoice__quotes" as="div" delay={90}>
            {testimonials.map((t) => (
              <figure className="tvq" key={t.name}>
                <span className="tvq__mark" aria-hidden="true">
                  &rdquo;
                </span>
                <blockquote className="tvq__text">{t.quote}</blockquote>
                <figcaption className="tvq__by">
                  {"avatar" in t && t.avatar ? (
                    <span className="tvq__av tvq__av--img">
                      <Image src={t.avatar} alt="" width={46} height={46} />
                    </span>
                  ) : (
                    <span className="tvq__av">{initials(t.name)}</span>
                  )}
                  <span className="tvq__id">
                    <span className="tvq__name">{t.name}</span>
                    <span className="tvq__role">
                      {t.role}
                      {t.site ? ` · ${t.site}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>

        {/* Roster as a hairline-divided strip. Boxes around four logos read as
            filler; rules let the marks themselves carry the section. */}
        <Reveal className="roster" as="div">
          <p className="roster__l">Recent clients</p>
          <ul className="roster__row">
            {clients.map((c) => (
              <li className="rost" key={c.name}>
                {/* Lockups carry dark type and need a light plate on the dark
                    field; marks pair a coloured glyph with themed DOM text and
                    must not get one, or the name goes white-on-white. The flag
                    is set here rather than inferred in CSS so the treatment
                    does not depend on :has() support. */}
                <span className={`rost__logo ${c.logo ? "rost__logo--plate" : ""}`}>
                  {c.logo ? (
                    <Image
                      src={c.logo}
                      alt={c.name}
                      width={c.w ?? 180}
                      height={c.h ?? 40}
                      className="rost__lockup"
                    />
                  ) : c.mark ? (
                    <>
                      <Image
                        src={c.mark}
                        alt=""
                        width={c.w ?? 32}
                        height={c.h ?? 32}
                        className="rost__mark"
                      />
                      <span className="rost__word">{c.name}</span>
                    </>
                  ) : (
                    <span className="rost__word">{c.name}</span>
                  )}
                </span>
                <span className="rost__work">{c.work}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
