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
const FACT_ICONS = {
  date: <path d="M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4" />,
  org: <path d="M4 20.5h16M6 20.5V8l6-4 6 4v12.5M10 20.5v-5h4v5M9.5 10.5h.01M14.5 10.5h.01" />,
  mail: <path d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5" />,
};
export type FactIcon = keyof typeof FACT_ICONS;

/* Fanned stack of policy cards beside the title: the current policy in
   front, the others behind. Decorative, so hidden from assistive tech. */
function CardStack({ front, frontTitle, frontText }: { front: PolicyKey | "all"; frontTitle: string; frontText: string }) {
  const back = policies.filter((x) => x.key !== front).slice(0, 3);
  return (
    <div className={t.stack} aria-hidden="true">
      {back.map((x, i) => (
        <div key={x.key} className={`${t.sheet} ${t.sheetBack}`} style={k(i)}>
          <span className={t.sheetIc}>
            <PolicyIcon k={x.key} size={18} />
          </span>
          <b>{x.short}</b>
        </div>
      ))}
      <div className={`${t.sheet} ${t.sheetFront}`}>
        <div className={t.sheetHead}>
          <span className={t.sheetIc}>
            {front === "all" ? (
              <svg className={t.icon} viewBox="0 0 24 24" width={22} height={22}>
                <path d="M5 4.5h10l4 4v11H5zM8.5 11h7M8.5 14.5h7M8.5 18h4" />
              </svg>
            ) : (
              <PolicyIcon k={front} size={22} />
            )}
          </span>
          <span className={t.sheetChip}>
            <i /> In effect
          </span>
        </div>
        <b className={t.sheetTitle}>{frontTitle}</b>
        <p className={t.sheetText}>{frontText}</p>
        <div className={t.sheetLines}>
          <i style={k(0)} />
          <i style={k(1)} />
          <i style={k(2)} />
        </div>
        <div className={t.sheetFoot}>
          <span>{site.legalName}</span>
          <span className={t.sheetSeal}>
            <svg className={t.icon} viewBox="0 0 24 24" width={16} height={16}>
              <path d="M6 12.5l4 4 8-9" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* Hero shared by the policies and the hub: breadcrumb, eyebrow, title,
   intro, the fact cards and the card stack, on the homepage's palette. */
export function LegalHero({
  crumbs,
  eyebrow,
  title,
  intro,
  facts,
  stack,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  intro: ReactNode;
  facts: { label: string; value: ReactNode; icon: FactIcon }[];
  stack: { front: PolicyKey | "all"; title: string; text: string };
}) {
  return (
    <div className={t.hero}>
      <i className={t.glowA} aria-hidden="true" />
      <i className={t.glowB} aria-hidden="true" />
      <div className={`${t.wrap} ${t.heroIn}`}>
        <div className={t.heroText}>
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
        </div>
        <CardStack front={stack.front} frontTitle={stack.title} frontText={stack.text} />
        <dl className={t.meta}>
          {facts.map((f, i) => (
            <div key={f.label} style={k(i)}>
              <span className={t.factIc} aria-hidden="true">
                <svg className={t.icon} viewBox="0 0 24 24" width={18} height={18}>
                  {FACT_ICONS[f.icon]}
                </svg>
              </span>
              <span>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </span>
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
          { label: "Last updated", value: <time dateTime={p.updatedIso}>{p.updated}</time>, icon: "date" },
          { label: "Issued by", value: site.legalName, icon: "org" },
          { label: "Questions", value: <a href={`mailto:${mail}`}>{mail}</a>, icon: "mail" },
        ]}
        stack={{ front: key, title: p.title, text: p.blurb }}
      />

      <div className={t.wrap}>
        <nav className={t.tabs} aria-label="Policies">
          {policies.map((x, i) => (
            <a key={x.key} href={x.href} aria-current={x.key === key ? "page" : undefined} style={k(i)}>
              <span className={t.tabIc}>
                <PolicyIcon k={x.key} size={16} />
              </span>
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
