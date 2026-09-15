import { marquee } from "@/lib/content";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <section className="marq" aria-label="Industries we serve">
      <div className="marq__label">Trusted across regulated, high-stakes industries</div>
      <div className="marq__viewport">
        <div className="marq__track">
        {items.map((m, i) => (
          <span className="marq__item" key={i} aria-hidden={i >= marquee.length}>
            {m}
          </span>
        ))}
        </div>
      </div>
    </section>
  );
}
