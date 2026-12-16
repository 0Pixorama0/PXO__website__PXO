import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "../Icons";
import { PixelField } from "./PixelField";
import { homeClients, type HomeClient } from "@/lib/home";
import s from "./home.module.css";
import h from "./hero.module.css";

const order = (n: number) => ({ "--w": n }) as CSSProperties;
const TITLE = "AI software, built to ship.".split(" ");

export function Hero() {
  return (
    <section className={`${s.hero} ${h.root}`} aria-labelledby="h1" data-hero>
      <div className={h.glow} aria-hidden="true">
        <i className={h.g1} />
        <i className={h.g2} />
        <i className={h.g3} />
        <i className={h.g4} />
        <i className={h.ring} />
        <i className={h.grid} />
        <i className={h.fade} />
      </div>
      <div className={`${s.wrap} ${s.hin}`}>
        <div className={s.htext}>
          <h1 id="h1">
            {TITLE.map((w, i) => (
              <span key={w}>
                <span className={s.word} style={order(i)}>
                  {i === TITLE.length - 1 ? (
                    <span className={`${h.wd} ${h.ship}`}>
                      {w}
                      <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="hero-ul" x1="0" x2="1">
                            <stop offset="0" stopColor="#5b2be8" />
                            <stop offset="1" stopColor="#d24bd0" />
                          </linearGradient>
                        </defs>
                        <path d="M2 6 C 30 2, 60 2, 98 5" pathLength={1} />
                      </svg>
                    </span>
                  ) : (
                    <span className={h.wd}>{w}</span>
                  )}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className={`${s.lede} ${s.enter} ${h.up}`} style={order(0)}>
            Pixorama designs, builds and runs production AI, cloud platforms and secure systems for growing
            businesses. No throwaway prototypes, and you own all of the code and IP.
          </p>
          <div className={`${s.ctas} ${s.enter} ${h.up}`} style={order(1)}>
            <a className={`${s.btn} ${h.cta}`} href="#contact">
              Book a discovery call
              <ArrowRight width={18} height={18} />
            </a>
            <a className={`${s.btn} ${s.ghost} ${h.ghost}`} href="#products">
              See our products
            </a>
          </div>
        </div>
      </div>
      <PixelField />
      <div className={s.wrap}>
        <div className={`${s.clients} ${h.clients}`}>
          {/* Two identical runs scroll by -50% for a seamless loop; the copy
              is hidden from assistive tech so names are read once. */}
          <div className={s.marquee} role="region" aria-label="Recent clients">
            <div className={s.track}>
              <ClientRun />
              <ClientRun hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientRun({ hidden }: { hidden?: boolean }) {
  return (
    <ul className={s.run} aria-hidden={hidden || undefined}>
      {homeClients.map((c) => (
        <li key={c.name} className={s.client}>
          <ClientLogo c={c} hidden={hidden} />
        </li>
      ))}
    </ul>
  );
}

function ClientLogo({ c, hidden }: { c: HomeClient; hidden?: boolean }) {
  if (c.logo) {
    return (
      <Image src={c.logo} alt={hidden ? "" : c.name} width={c.w} height={c.h} className={s.lockup} />
    );
  }
  return (
    <>
      <Image src={c.mark!} alt="" width={c.w} height={c.h} className={s.mark} />
      <span className={s.cname}>{c.name}</span>
    </>
  );
}
