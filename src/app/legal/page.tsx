import type { Metadata } from "next";
import { LegalFrame } from "@/components/legal/LegalFrame";
import { LegalHero, PolicyCard } from "@/components/legal/LegalPage";
import { policies, LEGAL_UPDATED, LEGAL_UPDATED_ISO } from "@/lib/legal";
import { site } from "@/lib/content";
import t from "@/components/legal/legal.module.css";

export const metadata: Metadata = {
  title: "Legal & Policies",
  description: "Privacy, terms, cookies and AI usage policies for Pixorama Private Limited.",
  alternates: { canonical: "/legal" },
};

export default function LegalHub() {
  const mail = site.email.toLowerCase();
  return (
    <LegalFrame>
      <LegalHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Legal & Policies" }]}
        eyebrow="Legal"
        title="Legal & Policies"
        intro={
          <p>
            The policies that apply to this website, our client work and our software platforms, written to be read.
            Issued by {site.legalName}, CIN {site.cin}.
          </p>
        }
        facts={[
          { label: "Last updated", value: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time>, icon: "date" },
          { label: "Questions", value: <a href={`mailto:${mail}`}>{mail}</a>, icon: "mail" },
        ]}
        stack={{ front: "all", title: "Four policies", text: "Privacy, terms, cookies and AI use, in plain language." }}
      />
      <div className={t.wrap}>
        <div className={t.hubGrid}>
          {policies.map((p, i) => (
            <PolicyCard key={p.key} p={p} i={i} />
          ))}
        </div>
      </div>
    </LegalFrame>
  );
}
