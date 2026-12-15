import Link from "next/link";
import { policies, policy, type PolicyKey } from "@/lib/legal";
import { docs } from "./docs";
import { PolicyArticle } from "./PolicyArticle";
import { PolicyModal } from "./PolicyModal";
import { PolicyIcon } from "./PolicyIcon";
import t from "./modal.module.css";

/* What an intercepted policy route renders: the policy inside the pop-up,
   with tabs to switch to the other policies without leaving it. */
export function PolicyModalPage({ k }: { k: PolicyKey }) {
  const p = policy(k);
  const d = docs[k];
  return (
    <PolicyModal title={p.title} updated={p.updated} fullHref={p.href}>
      <nav className={t.tabs} aria-label="Policies">
        {policies.map((x) => (
          <Link key={x.key} href={x.href} replace scroll={false} aria-current={x.key === k ? "page" : undefined}>
            <PolicyIcon k={x.key} size={16} />
            {x.short}
          </Link>
        ))}
      </nav>
      <div className={t.intro}>{d.intro}</div>
      <PolicyArticle glance={d.glance} sections={d.sections} idPrefix="m-" />
    </PolicyModal>
  );
}

/* The /legal hub as a pop-up: a card per policy. */
export function LegalHubModal() {
  return (
    <PolicyModal title="Legal & Policies">
      <p className={t.lead}>Choose a policy to read.</p>
      <div className={t.cards}>
        {policies.map((x) => (
          <Link key={x.key} href={x.href} replace scroll={false} className={t.card}>
            <span className={t.cardIc}>
              <PolicyIcon k={x.key} />
            </span>
            <span>
              <b>{x.title}</b>
              <small>{x.blurb}</small>
            </span>
            <i aria-hidden="true">→</i>
          </Link>
        ))}
      </div>
    </PolicyModal>
  );
}
