import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { PolicyIcon } from "@/components/legal/LegalPage";
import { policies, LEGAL_UPDATED, LEGAL_UPDATED_ISO } from "@/lib/legal";
import { site } from "@/lib/content";
import t from "@/components/legal/legal.module.css";

export const metadata: Metadata = {
  title: "Legal & Policies",
  description: "Privacy, terms, cookies and AI usage policies for Pixorama Private Limited.",
  alternates: { canonical: "/legal" },
};

export default function LegalHub() {
  return (
    <>
      <Nav />
      <main id="main" className={t.page}>
        <header className={t.hero}>
          <div className={`wrap ${t.heroIn}`}>
            <nav className={t.crumbs} aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Legal &amp; Policies</span>
            </nav>
            <span className="eyebrow">Legal</span>
            <h1 className={t.title}>Legal &amp; Policies</h1>
            <div className={t.intro}>
              <p>
                The policies that apply to this website, our client work and our software platforms, written to be
                read. Issued by {site.legalName}, CIN {site.cin}.
              </p>
            </div>
            <dl className={t.meta}>
              <div>
                <dt>Last updated</dt>
                <dd>
                  <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time>
                </dd>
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
          <div className={t.hubGrid}>
            {policies.map((p) => (
              <a key={p.key} href={p.href} className={t.card}>
                <span className={t.cardIc}>
                  <PolicyIcon k={p.key} />
                </span>
                <b>{p.title}</b>
                <span>{p.blurb}</span>
                <i aria-hidden="true">Read →</i>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
