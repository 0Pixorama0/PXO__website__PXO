import type { CSSProperties, ReactNode } from "react";
import { policies, policy, type PolicyKey } from "@/lib/legal";
import { site } from "@/lib/content";
import { LegalFrame, LegalTitle } from "./LegalFrame";
import { LegalToc } from "./LegalToc";
import { PolicyArticle } from "./PolicyArticle";
import type { LegalSection } from "./types";
import { PolicyIcon } from "./PolicyIcon";
import t from "./legal.module.css";

export type { LegalSection } from "./types";
export { PolicyIcon };

const k = (n: number) => ({ "--k": n }) as CSSProperties;
const mail = site.email.toLowerCase();

/* Hero shared by the policies and the hub: breadcrumb, eyebrow, title,
   intro and the facts row, on the homepage's white and violet. */
export function LegalHero({
  crumbs,
  eyebrow,
  title,
  intro,
  facts,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  intro: ReactNode;
  facts: { label: string; value: ReactNode }[];
}) {
  return (
    <div className={t.hero}>
      <i className={t.glowA} aria-hidden="true" />
      <i className={t.glowB} aria-hidden="true" />
      <div className={`${t.wrap} ${t.heroIn}`}>
        <nav className={t.crumbs} aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <span className={t.eye}>{eyebrow}</span>
        <LegalTitle text={title} />
        <div className={t.intro}>{intro}</div>
        <dl className={t.meta}>
          {facts.map((f, i) => (
            <div key={f.label} style={k(i)}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function PolicyCard({ p, i }: { p: (typeof policies)[number]; i: number }) {
  return (
    <a href={p.href} className={t.card} data-r="" style={k(i)}>
      <span className={t.cardIc}>
        <PolicyIcon k={p.key} size={22} />
      </span>
      <b>{p.title}</b>
      <span className={t.cardTx}>{p.blurb}</span>
      <span className={t.cardGo}>
        Read policy <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}

/* Shared layout for the four policies, built on the homepage frame. */
export function LegalPage({
  k: key,
  intro,
  glance,
  sections,
}: {
  k: PolicyKey;
  intro: ReactNode;
  glance: string[];
  sections: LegalSection[];
}) {
  const p = policy(key);
  return (
    <LegalFrame>
      <LegalHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Legal & Policies", href: "/legal" }, { label: p.title }]}
        eyebrow="Legal & Policies"
        title={p.title}
        intro={intro}
        facts={[
          { label: "Last updated", value: <time dateTime={p.updatedIso}>{p.updated}</time> },
          { label: "Issued by", value: site.legalName },
          { label: "Questions", value: <a href={`mailto:${mail}`}>{mail}</a> },
        ]}
      />

      <div className={t.wrap}>
        <nav className={t.tabs} aria-label="Policies">
          {policies.map((x, i) => (
            <a key={x.key} href={x.href} aria-current={x.key === key ? "page" : undefined} style={k(i)}>
              <PolicyIcon k={x.key} size={17} />
              {x.title}
            </a>
          ))}
        </nav>

        <div className={t.grid}>
          <aside className={t.side} data-lenis-prevent="">
            <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
          </aside>

          <article className={t.doc}>
            <PolicyArticle glance={glance} sections={sections} reveal />

            <aside className={t.ask} data-r="">
              <div>
                <h2>Questions about this policy?</h2>
                <p>
                  Write to us and a member of the team will reply. Please include enough detail for us to identify the
                  request.
                </p>
              </div>
              <a className={t.askBtn} href={`mailto:${mail}?subject=${encodeURIComponent(p.title)}`}>
                Email {mail} <span aria-hidden="true">→</span>
              </a>
            </aside>
          </article>
        </div>

        <section className={t.more} aria-labelledby="more-h">
          <div className={t.moreHead} data-r="">
            <span className={t.eye}>Keep reading</span>
            <h2 id="more-h">
              Other <em>policies</em>
            </h2>
          </div>
          <div className={t.cards}>
            {policies
              .filter((x) => x.key !== key)
              .map((x, i) => (
                <PolicyCard key={x.key} p={x} i={i} />
              ))}
          </div>
        </section>
      </div>
    </LegalFrame>
  );
}
