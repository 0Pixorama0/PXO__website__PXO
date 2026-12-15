import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { policies, policy, type PolicyKey } from "@/lib/legal";
import { site } from "@/lib/content";
import { LegalToc } from "./LegalToc";
import { PolicyArticle } from "./PolicyArticle";
import type { LegalSection } from "./types";
import t from "./legal.module.css";

export type { LegalSection } from "./types";

const ICONS: Record<PolicyKey, ReactNode> = {
  privacy: <path d="M12 3l7 2.8v5.4c0 4.3-2.9 8-7 9.8-4.1-1.8-7-5.5-7-9.8V5.8zM9.5 12l1.8 1.8 3.4-3.6" />,
  terms: <path d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 12.5h6.5M9 16h4.5" />,
  cookies: (
    <path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.3-3 3 3 0 0 1-3.4-3.3A3 3 0 0 1 12 3zM9 10.5h.01M10 15h.01M14.5 13.5h.01" />
  ),
  ai: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z" />,
};

export function PolicyIcon({ k, size = 20 }: { k: PolicyKey; size?: number }) {
  return (
    <svg className={t.icon} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {ICONS[k]}
    </svg>
  );
}

/* Shared layout for the four policies: header, policy switcher, a short
   summary, the numbered sections with a live table of contents, and a
   contact card. Colours come from the global tokens, so dark mode works. */
export function LegalPage({
  k,
  intro,
  glance,
  sections,
}: {
  k: PolicyKey;
  intro: ReactNode;
  glance: string[];
  sections: LegalSection[];
}) {
  const p = policy(k);
  return (
    <>
      <Nav />
      <main id="main" className={t.page}>
        <header className={t.hero}>
          <div className={`wrap ${t.heroIn}`}>
            <nav className={t.crumbs} aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/legal">Legal &amp; Policies</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{p.title}</span>
            </nav>
            <span className="eyebrow">Legal &amp; Policies</span>
            <h1 className={t.title}>{p.title}</h1>
            <div className={t.intro}>{intro}</div>
            <dl className={t.meta}>
              <div>
                <dt>Last updated</dt>
                <dd>
                  <time dateTime={p.updatedIso}>{p.updated}</time>
                </dd>
              </div>
              <div>
                <dt>Issued by</dt>
                <dd>{site.legalName}</dd>
              </div>
              <div>
                <dt>Questions</dt>
                <dd>
                  <a href={`mailto:${site.email.toLowerCase()}`}>{site.email.toLowerCase()}</a>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="wrap">
          <nav className={t.tabs} aria-label="Policies">
            {policies.map((x) => (
              <a key={x.key} href={x.href} aria-current={x.key === k ? "page" : undefined}>
                <PolicyIcon k={x.key} size={18} />
                {x.title}
              </a>
            ))}
          </nav>

          <div className={t.grid}>
            <aside className={t.side}>
              <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
            </aside>

            <article className={t.doc}>
              <PolicyArticle glance={glance} sections={sections} />

              <aside className={t.ask}>
                <div>
                  <h2>Questions about this policy?</h2>
                  <p>
                    Write to us and a member of the team will reply. Please include enough detail for us to identify
                    the request.
                  </p>
                </div>
                <a className={t.askBtn} href={`mailto:${site.email.toLowerCase()}?subject=${encodeURIComponent(p.title)}`}>
                  Email {site.email.toLowerCase()}
                </a>
              </aside>
            </article>
          </div>

          <section className={t.more} aria-labelledby="more-h">
            <h2 id="more-h">Other policies</h2>
            <div className={t.cards}>
              {policies
                .filter((x) => x.key !== k)
                .map((x) => (
                  <a key={x.key} href={x.href} className={t.card}>
                    <span className={t.cardIc}>
                      <PolicyIcon k={x.key} />
                    </span>
                    <b>{x.title}</b>
                    <span>{x.blurb}</span>
                    <i aria-hidden="true">Read →</i>
                  </a>
                ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
