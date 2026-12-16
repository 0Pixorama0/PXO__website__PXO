import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "../Logo";
import { faqs, site } from "@/lib/content";
import { ServiceModels } from "./ServiceModels";
import { ProofCards } from "./ProofCards";
import { ProcessSteps } from "./ProcessSteps";
import { ProcessGlow } from "./ProcessGlow";
import { homeServices } from "@/lib/home";
import { policies } from "@/lib/legal";
import s from "./home.module.css";
import type { CSSProperties } from "react";
import { FaqReveal } from "./FaqReveal";
import f from "./faq.module.css";
import { FooterReveal } from "./FooterReveal";
import ft from "./footer.module.css";
import { ServicesReveal } from "./ServicesReveal";
import sv from "./services.module.css";
import { Fragment } from "react";
import { AboutReveal } from "./AboutReveal";
import ab from "./about.module.css";

/* Section ids match the previous homepage, so /about, /services and every
   existing /#anchor link keep landing in the right place. */

export function Services() {
  const head = "Five things we do well, with one senior team.".split(" ");
  return (
    <section id="capabilities" className={`${s.sec} ${s.wrap}`} aria-labelledby="sv-h">
      <ServicesReveal>
        <div className={s.shead}>
          <h2 id="sv-h">
            {head.map((w, i) => (
              <Fragment key={i}>
                <span className={sv.w}>
                  <span style={{ "--k": i } as CSSProperties}>{w}</span>
                </span>
                {i < head.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          <p className={`${s.oneline} ${sv.sub}`}>
            The people on your first call are the people who build your product.
          </p>
        </div>
        <div className={s.grid}>
          {homeServices.map((v, i) => {
            const text = (
              <div className={s.tx}>
                <h3>{v.name}</h3>
                <p>{v.body}</p>
              </div>
            );
            const image = (
              <div className={s.im} data-model={v.model}>
                <Image
                  src={v.img}
                  width={1000}
                  height={750}
                  alt={v.alt}
                  sizes={v.size === "wide" ? "(max-width: 760px) 100vw, 420px" : "(max-width: 760px) 100vw, 440px"}
                />
              </div>
            );
            return (
              <article
                key={v.name}
                className={`${s.svc} ${sv.card} ${v.size ? s[v.size] : ""}`}
                style={{ background: v.tint, "--k": i } as CSSProperties}
              >
                {v.size === "wide" ? text : image}
                {v.size === "wide" ? image : text}
              </article>
            );
          })}
        </div>
      </ServicesReveal>
      <ServiceModels />
    </section>
  );
}

export function About() {
  let n = 0;
  const words = (text: string) => {
    const list = text.split(" ");
    return list.map((w, i) => (
      <Fragment key={i}>
        <span className={ab.w}>
          <span style={{ "--k": n++ } as CSSProperties}>{w}</span>
        </span>
        {i < list.length - 1 ? " " : null}
      </Fragment>
    ));
  };
  return (
    <section id="company" className={`${s.sec} ${s.wrap}`} aria-labelledby="ab-h">
      <AboutReveal className={s.ahead}>
        <h2 id="ab-h">
          {words("Built like it is ours.")}{" "}
          <em>
            {words("Handed over")}{" "}
            <span style={{ whiteSpace: "nowrap" }}>
              {words("like it is")}{" "}
              <span className={ab.w}>
                <span className={ab.mark} style={{ "--k": n++ } as CSSProperties}>
                  yours.
                </span>
              </span>
            </span>
          </em>
        </h2>
        <p className={ab.p}>
          We are a small, senior, engineering-led team. We take products from the first call to production, then keep
          them running.
        </p>
      </AboutReveal>

      <ProofCards />
    </section>
  );
}

export function Process() {
  return (
    <section id="method" className={`${s.sec} ${s.process}`} aria-labelledby="ps-h">
      <ProcessGlow />
      <div className={s.wrap}>
        <h2 id="ps-h" data-rv>
          How a project runs, from first call to production.
        </h2>
        <ProcessSteps />
      </div>
    </section>
  );
}

/* Native <details>, so every answer is in the served HTML. */
export function Faq() {
  return (
    <section id="faq" className={`${s.sec} ${s.faq}`} aria-labelledby="fq-h">
      <FaqReveal className={s.faqIn}>
        <div className={s.faqHead}>
          <span className={`${s.faqEye} ${f.eye}`}>Answers</span>
          <h2 id="fq-h">
            <span className={f.w} style={{ "--k": 0 } as CSSProperties}>
              Questions,
            </span>{" "}
            <span className={f.w} style={{ "--k": 1 } as CSSProperties}>
              <em className={f.grad}>answered.</em>
            </span>
          </h2>
          <p className={f.sub}>The essentials on what we build, how we work, and what you walk away owning.</p>
        </div>
        <div className={`${s.qs} ${f.list}`}>
          {faqs.map((q, i) => (
            <details key={q.q} className={f.row} open={i === 0} style={{ "--k": i } as CSSProperties}>
              <summary>
                <span>{q.q}</span>
                <i aria-hidden="true" />
              </summary>
              <div className={`${s.qa} ${f.ans}`}>
                <p>{q.a}</p>
                {q.link && (
                  <a href={q.link.href}>
                    {q.link.label} <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
        <p className={`${s.faqFoot} ${f.foot}`} style={{ "--n": faqs.length } as CSSProperties}>
          Still weighing it up? <a href="/contact">Ask us directly</a>
        </p>
      </FaqReveal>
    </section>
  );
}

/* `base` works as in Header: "/" when the footer sits on another page. */
export function HomeFooter({ base = "" }: { base?: string }) {
  const k = (n: number) => ({ "--k": n }) as CSSProperties;
  const links = (items: { href: string; label: string }[]) =>
    items.map((l, i) => (
      <a key={l.label} href={l.href.startsWith("#") ? base + l.href : l.href} style={{ "--i": i } as CSSProperties}>
        {l.label}
      </a>
    ));

  return (
    <FooterReveal>
      <div className={s.wrap}>
        <div className={s.fcols}>
          <div className={`${s.fb} ${ft.col}`} style={k(0)}>
            <span className={`${s.logo} ${ft.mark}`} style={{ color: "#fff" }}>
              <LogoMark size={46} id="home-foot" />
              Pixorama
            </span>
            <p style={{ maxWidth: 340 }}>AI, cloud and secure software for growing businesses.</p>
          </div>
          <div className={ft.col} style={k(1)}>
            <span className={s.h}>Services</span>
            {links(homeServices.map((v) => ({ href: "#capabilities", label: v.short })))}
          </div>
          <div className={ft.col} style={k(2)}>
            <span className={s.h}>Products</span>
            {links([
              { href: "#products", label: "PXO AI" },
              { href: "https://floatmate.io", label: "FloatMate" },
              { href: "https://aeo.pixoramagroup.com", label: "AEO Platform" },
              { href: "#products", label: "PXO CRM" },
              { href: "#products", label: "AI ITAD" },
              { href: "/products", label: "All products" },
            ])}
          </div>
          <div className={ft.col} style={k(3)}>
            <span className={s.h}>Company</span>
            {links([
              { href: "#company", label: "About" },
              { href: "#method", label: "Process" },
              { href: "/blog", label: "Blog" },
              { href: "/news", label: "News" },
              { href: site.linkedinHref, label: "LinkedIn" },
              { href: site.instagramHref, label: "Instagram" },
              { href: "#contact", label: "Contact" },
            ])}
          </div>
          <div className={ft.col} style={k(4)}>
            <span className={s.h}>Legal &amp; Policies</span>
            {policies.map((x, i) => (
              <Link key={x.key} href={x.href} scroll={false} style={{ "--i": i } as CSSProperties}>
                {x.title}
              </Link>
            ))}
          </div>
        </div>
        <div className={`${s.legal} ${ft.legal}`}>
          <span>
            © {new Date().getFullYear()} {site.legalName} · CIN {site.cin}
          </span>
          <span style={{ display: "flex", gap: 20 }}>
            <Link href="/legal" scroll={false}>
              Legal &amp; Policies
            </Link>
          </span>
        </div>
      </div>
    </FooterReveal>
  );
}
