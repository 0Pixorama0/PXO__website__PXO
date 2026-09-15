"use client";

import { useState } from "react";
import { Reveal } from "../Motion";
import { Cloud, Spark, Devices, Window, Search, Plus, ArrowRight } from "../Icons";
import { capabilities } from "@/lib/content";

const icons: Record<string, typeof Cloud> = {
  cloud: Cloud,
  ai: Spark,
  mobile: Devices,
  product: Window,
  growth: Search,
};

export function Capabilities() {
  const [active, setActive] = useState(0);
  const cap = capabilities[active];
  const Icon = icons[cap.id];

  return (
    <section className="section" id="capabilities">
      <div className="wrap">
        <Reveal as="div" className="head">
          <span className="eyebrow">What we do</span>
          <h2 className="h2">
            Five capabilities, <span className="gt">one engineering standard.</span>
          </h2>
          <p className="lead">
            We deliver across the full lifecycle, from architecture and build to hardening, growth,
            and 24/7 operations. Engagements combine these pillars to fit the outcome you need.
          </p>
        </Reveal>

        <div className="caps__grid">
          <div className="caps__list" role="tablist" aria-label="Capabilities">
            {capabilities.map((c, i) => {
              const RowIcon = icons[c.id];
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={i === active}
                  className={`caprow ${i === active ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="caprow__bar" />
                  <span className="caprow__ico">
                    <RowIcon />
                  </span>
                  <span className="caprow__text">
                    <span className="caprow__num">{c.num}</span>
                    <span className="caprow__name">{c.name}</span>
                    <span className="caprow__tag">{c.tagline}</span>
                  </span>
                  <span className="caprow__plus">
                    <Plus />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="caps__panel">
            <div className="caps__panel-in" key={cap.id}>
              <div className="capfade" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div className="caps__ico">
                  <Icon />
                </div>
                <h3 className="caps__pname">{cap.name}</h3>
                <p className="caps__pdesc">{cap.description}</p>

                <div className="caps__facets">
                  {cap.facets.map((f) => (
                    <div className="facet" key={f.label}>
                      <div className="facet__l">{f.label}</div>
                      <div className="facet__b">{f.body}</div>
                    </div>
                  ))}
                </div>

                <ul className="caps__points">
                  {cap.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                <a href="#contact" className="tlink" style={{ marginTop: 28 }}>
                  Talk to us about {cap.name} <ArrowRight className="arw" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
