import Image from "next/image";
import { Reveal } from "../Motion";
import { ArrowRight } from "../Icons";
import { industries } from "@/lib/content";

export function Industries() {
  return (
    <section className="section tint">
      <div className="wrap">
        <div className="ind">
          <Reveal as="div" className="ind__left">
            <span className="eyebrow">Industries</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              Domain fluency where <span className="gt">it matters most.</span>
            </h2>
            <p className="lead" style={{ marginTop: 22 }}>
              We pair engineering depth with the regulatory and operational context of the sectors we
              serve, so solutions land in the real world, not just the lab.
            </p>
            <div
              style={{
                marginTop: 28,
                borderRadius: "var(--r-lg)",
                overflow: "hidden",
                aspectRatio: "16/10",
                position: "relative",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <Image src="/img/team.jpg" alt="A Pixorama delivery squad collaborating" fill sizes="40vw" style={{ objectFit: "cover" }} />
            </div>
          </Reveal>

          <Reveal as="div" className="ind__list" delay={80}>
            {industries.map((ind, i) => (
              <div className="indrow" key={ind.name}>
                <span className="indrow__i">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span className="indrow__name">{ind.name}</span>
                    <ArrowRight className="indrow__arw" />
                  </div>
                  <div className="indrow__note">{ind.note}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
