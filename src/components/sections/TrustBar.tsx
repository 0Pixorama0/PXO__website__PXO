import { Reveal } from "../Motion";
import { ShieldCheck, Activity, Star, Refresh, Users } from "../Icons";

const items = [
  { ico: ShieldCheck, value: "SOC 2 · ISO 27001", label: "Aligned security practices" },
  { ico: Activity, value: "99.98% uptime", label: "SLA-backed reliability" },
  { ico: Star, value: "4.9 / 5", label: "Average client rating" },
  { ico: Refresh, value: "100% ownership", label: "Code & IP handed to you" },
  { ico: Users, value: "Senior-only", label: "No juniors on your budget" },
];

export function TrustBar() {
  return (
    <section className="trustbar" aria-label="Credentials">
      <div className="wrap wrap-wide">
        <Reveal className="trustbar__in" as="div">
          {items.map((it) => (
            <div className="trustitem" key={it.value}>
              <span className="trustitem__ico">
                <it.ico width={20} height={20} />
              </span>
              <span>
                <span className="trustitem__n">{it.value}</span>
                <span className="trustitem__l">{it.label}</span>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
