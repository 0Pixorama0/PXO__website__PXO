import type { LegalSection } from "./types";
import t from "./legal.module.css";

/* The body of a policy: the "At a glance" summary and the numbered
   sections. Shared by the full page and the pop-up; the pop-up passes an
   id prefix so its anchors never clash with a page open underneath. */
export function PolicyArticle({
  glance,
  sections,
  idPrefix = "",
  reveal = false,
}: {
  glance: string[];
  sections: LegalSection[];
  idPrefix?: string;
  /** Mark the blocks for LegalReveal (full page only). */
  reveal?: boolean;
}) {
  const r = reveal ? { "data-r": "" } : {};
  return (
    <div className={t.art}>
      <section className={t.glance} {...r} aria-labelledby={`${idPrefix}glance-h`}>
        <h2 id={`${idPrefix}glance-h`}>At a glance</h2>
        <ul>
          {glance.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className={t.glanceNote}>This summary is for convenience. The full text below is what applies.</p>
      </section>

      {sections.map((s, i) => (
        <section key={s.id} id={`${idPrefix}${s.id}`} className={t.sec} {...r} aria-labelledby={`${idPrefix}${s.id}-h`}>
          <h2 id={`${idPrefix}${s.id}-h`}>
            <span className={t.num}>{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </h2>
          <div className={t.body}>{s.body}</div>
        </section>
      ))}
    </div>
  );
}
