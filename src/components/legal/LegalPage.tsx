import type { CSSProperties, ReactNode } from "react";
import { policies, policy, type PolicyKey } from "@/lib/legal";
import { site } from "@/lib/content";
import { LegalFrame, LegalTitle } from "./LegalFrame";
import { LegalToc } from "./LegalToc";
import { PolicyArticle } from "./PolicyArticle";
import type { LegalSection } from "./types";
import { PolicyIcon, tone } from "./PolicyIcon";
import t from "./legal.module.css";

export type { LegalSection } from "./types";
export { PolicyIcon };

const k = (n: number) => ({ "--k": n }) as CSSProperties;
const mail = site.email.toLowerCase();

const FACT_ICONS = {
  date: (
    <>
      <rect className={t.duo} x="4" y="5.5" width="16" height="15" rx="3" />
      <rect x="4" y="5.5" width="16" height="15" rx="3" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      <circle className={t.dot} cx="9" cy="14.5" r="1.1" />
      <circle className={t.dot} cx="12" cy="14.5" r="1.1" />
      <circle className={t.dot} cx="15" cy="14.5" r="1.1" />
    </>
  ),
  org: (
    <>
      <path className={t.duo} d="M5 20.5V9l7-5 7 5v11.5z" />
      <path d="M3.5 20.5h17M5 20.5V9l7-5 7 5v11.5" />
      <path d="M10 20.5v-4.5h4v4.5M9 11h.01M15 11h.01M12 11h.01" />
    </>
  ),
  mail: (
    <>
      <rect className={t.duo} x="3" y="5.5" width="18" height="13" rx="3" />
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
};
/* Each fact card's colour pair, from the homepage palette. */
const FACT_TONES = {
  date: ["#2e8bff", "#5b2be8"],
  org: ["#5b2be8", "#9b3fe0"],
  mail: ["#ff4fa3", "#ff5a36"],
} as const;
export type FactIcon = keyof typeof FACT_ICONS;

/* Fanned stack of policy cards beside the title: the current policy in
   front, the others behind. Decorative, so hidden from assistive tech. */
function CardStack({ front, frontTitle, frontText }: { front: PolicyKey | "all"; frontTitle: string; frontText: string }) {
  const back = policies.filter((x) => x.key !== front).slice(0, 3);
  return (
    <div className={t.stack} aria-hidden="true">
      {back.map((x, i) => (
        <div key={x.key} className={`${t.sheet} ${t.sheetBack}`} style={tone(x.key, k(i))}>
          <span className={t.sheetIc}>
            <PolicyIcon k={x.key} size={20} />
          </span>
          <b>{x.short}</b>
        </div>
      ))}
      <div className={`${t.sheet} ${t.sheetFront}`} style={tone(front)}>
        <div className={t.sheetCover}>
          <span className={t.sheetBig}>
            <PolicyIcon k={front} size={30} />
          </span>
          <span className={t.sheetChip}>
            <i /> In effect
          </span>
        </div>
        <div className={t.sheetBody}>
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
            <div key={f.label} style={{ ...k(i), "--a1": FACT_TONES[f.icon][0], "--a2": FACT_TONES[f.icon][1] } as CSSProperties}>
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
    <a href={p.href} className={t.card} data-r="" style={tone(p.key, k(i))}>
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
            <a key={x.key} href={x.href} aria-current={x.key === key ? "page" : undefined} style={tone(x.key, k(i))}>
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
