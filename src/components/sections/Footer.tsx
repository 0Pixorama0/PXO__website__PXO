import Link from "next/link";
import { LogoMark } from "../Logo";
import { LinkedIn, Instagram } from "../Icons";
import { site, nav, capabilities } from "@/lib/content";
import { policies } from "@/lib/legal";

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap wrap-wide" style={{ position: "relative", zIndex: 1 }}>
        <div className="footer__top">
          <div className="footer__brand">
            <span className="logo">
              <LogoMark size={40} />
              <span className="logo__word">Pixorama</span>
            </span>
            <p className="footer__tag">
              Engineering the software backbone of ambitious enterprises. Cloud, AI, and security
              platforms. Shipped fast, run reliably, built to be handed back to you.
            </p>
          </div>

          <div className="footer__col">
            <p>Explore</p>
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <p>Capabilities</p>
            {capabilities.map((c) => (
              <a key={c.id} href="/#capabilities">
                {c.name}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <p>Legal &amp; Policies</p>
            {policies.map((x) => (
              <Link key={x.key} href={x.href} scroll={false}>
                {x.title}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <p>Contact</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={`https://${site.domain}`}>{site.domain}</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} Pixorama · All rights reserved.
            <Link className="footer__legal" href="/legal" scroll={false}>
              Legal &amp; Policies
            </Link>
          </span>
          <div className="footer__social">
            <a href={site.linkedinHref} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedIn width={18} height={18} />
            </a>
            <a href={site.instagramHref} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram width={18} height={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer__watermark" aria-hidden="true">
        Pixorama
      </div>
    </footer>
  );
}
