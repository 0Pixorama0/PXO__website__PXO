"use client";

import { useState } from "react";
import { Reveal } from "../Motion";
import { logos } from "@/lib/logos";

const filters = [
  { label: "All", cat: "all" },
  { label: "Cloud", cat: "cloud" },
  { label: "Languages", cat: "lang" },
  { label: "Data", cat: "data" },
  { label: "AI", cat: "ai" },
  { label: "DevOps", cat: "devops" },
];

const security = ["SOC 2", "ISO 27001", "Zero-Trust", "OAuth / OIDC", "Vault", "SIEM"];

export function TechStack() {
  const [active, setActive] = useState("all");

  return (
    <section className="section stack">
      <div className="wrap">

        <Reveal className="head head--center">
          <span className="eyebrow eyebrow--center">How we build</span>
          <h2 className="h2">
            {logos.length} tools, <span className="gt">one bar for quality.</span>
          </h2>
        </Reveal>

        <Reveal className="stack__filters" as="div">
          <div role="tablist" aria-label="Filter technologies" style={{ display: "contents" }}>
            {filters.map((f) => (
              <button
                key={f.cat}
                role="tab"
                aria-selected={active === f.cat}
                className={`filt ${active === f.cat ? "is-active" : ""}`}
                onClick={() => setActive(f.cat)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="logowall" as="div">
          {logos.map((l) => {
            const dim = active !== "all" && l.cat !== active;
            return (
              <div
                key={l.name}
                className={`logocell ${dim ? "is-dim" : ""}`}
                style={{ ["--bc" as string]: l.hex }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={l.d} />
                </svg>
                <span>{l.name}</span>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="stack__sec" as="div">
          <span className="stack__sec-label">Security &amp; compliance, by default</span>
          <div className="stack__sec-tags">
            {security.map((s) => (
              <span className="tag-mini" key={s}>
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
