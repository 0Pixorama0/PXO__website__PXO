import type { CSSProperties } from "react";
import { CallClock } from "./CallClock";
import { FloatMateMock } from "./FloatMateMock";
import { CrmDemo } from "./CrmDemo";
import { ItadMock } from "./ItadMock";
import { AeoMock } from "./AeoMock";
import { AgentAvatar, AgentMini, BookedChip, CallerAvatar, ChannelRow } from "./AgentDoodles";
import { Fragment } from "react";
import s from "./home.module.css";
import pr from "./products.module.css";
import { ProductsReveal } from "./ProductsReveal";

const HEAD = "Five products we build, run and use ourselves.".split(" ");
const WAVE = [30, 70, 100, 55, 85, 40, 95, 60, 80, 35, 75, 50, 90, 45, 65, 30];

/* Product screens are drawn in markup with sample data, hence the note below. */
export function Products() {
  return (
    <section id="products" className={`${s.sec} ${s.products}`} aria-labelledby="pr-h">
      <div className={s.wrap}>
        <ProductsReveal>
        <div className={s.shead} data-pr="head">
          <h2 id="pr-h">
            {HEAD.map((w, i) => (
              <Fragment key={i}>
                <span className={pr.w}>
                  <span style={{ "--k": i } as CSSProperties}>{w}</span>
                </span>
                {i < HEAD.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          <p className={pr.sub}>Same team, same stack and same standards as every client project.</p>
        </div>
        <div className={s.stack}>
          <article
            className={s.sc}
            style={{ "--i": "0", "--c": "#5B2BE8", "--fg": "#FFFFFF" } as CSSProperties}
            data-card
            data-pr
          >
            <i className={pr.sheen} aria-hidden="true" />
            <div className={`${s.sct} ${pr.sct}`}>
              <h3>PXO AI</h3>
              <p>
                Voice and chat agents that answer calls, book appointments and follow up. One agent across
                phone, your website and 11 messaging channels.
              </p>
              <a href="https://ai.pixoramagroup.com" aria-label="Visit PXO AI">Visit →</a>
            </div>
            <div className={`${s.sca} ${pr.sca}`}>
              <div className={s.mk}>
                <div
                  className={s.ui}
                  style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "14px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <AgentAvatar />
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: "600" }}>PXO Agent</div>
                        <div style={{ fontSize: "12px", color: "var(--soft)" }}>Inbound call</div>
                      </div>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontWeight: "600",
                        color: "#0B7A57",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background: "var(--mint)",
                        }}
                      />
                      Live <CallClock />
                    </span>
                  </div>
                  <div className={s.wave} aria-hidden="true">
                    {WAVE.map((h, i) => (
                      <i
                        key={i}
                        style={{ height: `${h}%`, "--d": `-${((i * 0.37) % 1.1).toFixed(2)}s` } as CSSProperties}
                      />
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div className={s.bubRow}>
                      <CallerAvatar />
                      <div
                        className={s.bub}
                        style={{ borderRadius: "12px 12px 12px 4px", background: "#F3F3F8" }}
                      >
                        Can I book a service for Friday?
                      </div>
                    </div>
                    <div className={`${s.bubRow} ${s.bubMe}`}>
                      <div
                        className={s.bub}
                        style={{
                          borderRadius: "12px 12px 4px 12px",
                          background: "#EEE8FF",
                          color: "#2A1580",
                        }}
                      >
                        Yes. 10:30 or 2:00 is free. Which suits you?
                      </div>
                      <AgentMini />
                    </div>
                  </div>
                  <BookedChip />
                  <ChannelRow />
                </div>
              </div>
            </div>
          </article>

          <article
            className={s.sc}
            style={{ "--i": "1", "--c": "#2E8BFF", "--fg": "#0D0D1A" } as CSSProperties}
            data-card
            data-pr
          >
            <i className={pr.sheen} aria-hidden="true" />
            <div className={`${s.sct} ${pr.sct}`}>
              <h3>FloatMate</h3>
              <p>
                A real-time AI copilot for interviews, meetings and sales calls on macOS and Windows. It
                listens, catches the question and drafts your answer in a floating overlay. Plans from ₹599.
              </p>
              <a href="https://floatmate.io" aria-label="Visit FloatMate">Visit →</a>
            </div>
            <div className={`${s.sca} ${pr.sca}`}>
              <div className={s.mk}>
                <FloatMateMock />
              </div>
            </div>
          </article>

          <article
            className={`${s.sc} ${s.scAeo}`}
            style={{ "--i": "2", "--c": "#FFB31A", "--fg": "#0D0D1A" } as CSSProperties}
            data-card
            data-pr
          >
            <i className={pr.sheen} aria-hidden="true" />
            <div className={`${s.sct} ${pr.sct}`}>
              <h3>AEO Visibility Platform</h3>
              <p>
                See how AI assistants describe your brand, and what to fix. Built for marketing teams and
                agencies.
              </p>
              <a href="https://aeo.pixoramagroup.com">Check your visibility →</a>
            </div>
            <div className={`${s.sca} ${pr.sca}`}>
              <div className={s.mk} style={{ maxWidth: "380px" }}>
                <AeoMock />
              </div>
            </div>
          </article>

          <article
            className={s.sc}
            style={{ "--i": "3", "--c": "#FF5A36", "--fg": "#0D0D1A" } as CSSProperties}
            data-card
            data-pr
          >
            <i className={pr.sheen} aria-hidden="true" />
            <div className={`${s.sct} ${pr.sct}`}>
              <h3>PXO CRM</h3>
              <p>
                A CRM shaped around your sales process, not the other way round. Hosted on your infrastructure
                if you want it.
              </p>
              <a href="#contact">Book a demo →</a>
            </div>
            <div className={`${s.sca} ${pr.sca}`}>
              <div className={s.mk} style={{ maxWidth: "460px" }}>
                <CrmDemo />
              </div>
            </div>
          </article>

          <article
            className={s.sc}
            style={{ "--i": "4", "--c": "#14C38E", "--fg": "#0D0D1A" } as CSSProperties}
            data-card
            data-pr
          >
            <i className={pr.sheen} aria-hidden="true" />
            <div className={`${s.sct} ${pr.sct}`}>
              <h3>AI ITAD Decommission</h3>
              <p>
                AI-assisted device inspection for IT asset disposition. Capture, verify and certify every
                retired device.
              </p>
              <a href="#contact">Talk to us →</a>
            </div>
            <div className={`${s.sca} ${pr.sca}`}>
              <div className={s.mk} style={{ maxWidth: "470px" }}>
                <ItadMock />
              </div>
            </div>
          </article>
        </div>
        </ProductsReveal>

        <p className={s.note}>Product screens are illustrations with sample data.</p>
      </div>
    </section>
  );
}
