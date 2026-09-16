import { LogoMark } from "../Logo";
import { X, LinkedIn, GitHub } from "../Icons";
import { site, nav, capabilities } from "@/lib/content";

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
              <a key={c.id} href="#capabilities">
                {c.name}
              </a>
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
            <a className="footer__legal" href="/privacy">
              Privacy
            </a>
            <a className="footer__legal" href="/terms">
              Terms
            </a>
          </span>
          <div className="footer__social">
            <a href={`https://${site.domain}`} aria-label="X / Twitter">
              <X width={18} height={18} />
            </a>
            <a href={`https://${site.domain}`} aria-label="LinkedIn">
              <LinkedIn width={18} height={18} />
            </a>
            <a href={`https://${site.domain}`} aria-label="GitHub">
              <GitHub width={18} height={18} />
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
