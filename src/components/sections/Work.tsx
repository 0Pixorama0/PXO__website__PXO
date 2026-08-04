import Image from "next/image";
import { Reveal } from "../Motion";
import { work } from "@/lib/content";

export function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">

        <div className="work__list">
          {work.map((c) => (
            <Reveal as="article" className="work__item" key={c.id}>
              <div className="work__media">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  width={880}
                  height={660}
                  sizes="(max-width: 860px) 100vw, 46vw"
                />
              </div>
              <div className="work__content">
                <div className="work__tags">
                  <span className="chip">{c.discipline}</span>
                  <span className="work__sector" style={{ alignSelf: "center" }}>
                    {c.sector}
                  </span>
                </div>
                <h3 className="work__title">{c.title}</h3>
                <p className="work__summary">{c.summary}</p>

                <div className="work__stack">
                  {c.stack.map((s) => (
                    <span className="tag-mini" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
