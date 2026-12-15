"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/lib/content";
import s from "./home.module.css";
import c from "./contact.module.css";

type Field = "name" | "email" | "message";
type Status = { kind: "idle" | "sending" | "sent" } | { kind: "mail"; details: string };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [copied, setCopied] = useState("Copy details");
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  /* Flag the section once it scrolls into view so contact.module.css can
     run the entrance. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const [name, email, company, type, message] = ["name", "email", "company", "type", "message"].map(get);

    /* Same rules as /api/contact, so the server never rejects what passed here. */
    const next: Partial<Record<Field, string>> = {};
    if (!name) next.name = "Please tell us your name.";
    if (!emailRe.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 12) next.message = "Please add a little more detail.";
    if (message.length > 5000) next.message = "Please keep this under 5,000 characters.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, company, type, message }),
    }).catch(() => null);

    if (res?.ok) {
      setStatus({ kind: "sent" });
      form.reset();
      return;
    }

    /* SMTP not configured, or the send failed: hand over to the visitor's email
       app, and keep their text on screen in case they do not have one. */
    const subject = `Project enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\nEngagement type: ${type}\n\n${message}`;
    setCopied("Copy details");
    setStatus({ kind: "mail", details: `${subject}\n\n${body}` });
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const attrs = (k: Field) => ({
    id: `f-${k}`,
    name: k,
    required: true,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    onChange: () => errors[k] && setErrors((x) => ({ ...x, [k]: undefined })),
  });
  const error = (k: Field) =>
    errors[k] ? (
      <span className={`${s.err} ${c.err}`} id={`e-${k}`}>
        {errors[k]}
      </span>
    ) : null;

  const k = (n: number) => ({ "--k": n }) as CSSProperties;
  const word = (w: string, n: number) => (
    <span className={c.w}>
      <span style={k(n)}>{w}</span>
    </span>
  );

  return (
    <section
      ref={ref}
      id="contact"
      className={`${s.sec} ${s.contact} ${c.root}`}
      aria-labelledby="ct-h"
      data-in={inView}
    >
      <div className={c.bg} aria-hidden="true">
        <i className={c.b1} />
        <i className={c.b2} />
        <i className={c.b3} />
        <i className={c.grid} />
      </div>
      <div className={`${s.wrap} ${s.cbox}`}>
        <div className={s.cl}>
          <h2 id="ct-h">
            {word("Ready", 0)} {word("to", 1)} {word("build?", 2)} {word("Let’s", 3)}{" "}
            <span className={c.w}>
              <span className={c.talk} style={k(4)}>
                talk.
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 7 C 25 2, 55 2, 98 5" pathLength={1} />
                </svg>
              </span>
            </span>
          </h2>
          <p className={c.up} style={k(0)}>
            Tell us what you are building. We will come back with questions, a rough plan and the engagement model
            that fits.
          </p>
          <address className={c.up} style={k(1)}>
            Email <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            {site.legalName}
            <br />
            {site.address.street}, {site.address.city}, J&amp;K {site.address.postalCode}
          </address>
        </div>
        <form className={c.form} onSubmit={onSubmit} noValidate aria-label="Project enquiry">
          <div className={`${s.row} ${c.it}`} style={k(0)}>
            <div className={s.f}>
              <label htmlFor="f-name">Name</label>
              <input {...attrs("name")} maxLength={120} autoComplete="name" />
              {error("name")}
            </div>
            <div className={s.f}>
              <label htmlFor="f-email">Work email</label>
              <input {...attrs("email")} maxLength={254} type="email" autoComplete="email" />
              {error("email")}
            </div>
          </div>
          <div className={`${s.row} ${c.it}`} style={k(1)}>
            <div className={s.f}>
              <label htmlFor="f-co">Company</label>
              <input id="f-co" name="company" maxLength={160} autoComplete="organization" />
            </div>
            <div className={s.f}>
              <label htmlFor="f-type">Engagement type</label>
              <select id="f-type" name="type">
                <option>Outcome-based project</option>
                <option>Dedicated squad</option>
                <option>Specialist augmentation</option>
                <option>Advisory &amp; architecture</option>
                <option>Not sure yet</option>
              </select>
            </div>
          </div>
          <div className={`${s.f} ${c.it}`} style={k(2)}>
            <label htmlFor="f-message">What are you building?</label>
            <textarea {...attrs("message")} rows={5} placeholder="A few lines on the product, users and timeline" />
            {error("message")}
          </div>
          <div className={c.it} style={k(3)}>
            <button className={`${s.btn} ${s.send} ${c.send}`} type="submit" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? (
                <>
                  <span className={c.spin} aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  Send project details
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </button>
          </div>
          <div
            key={status.kind}
            className={`${s.status} ${status.kind === "sent" || status.kind === "mail" ? `${s.on} ${c.status}` : ""}`}
            role="status"
            aria-live="polite"
          >
            {status.kind === "sent" ? <p>
                <svg className={c.tick} viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" />
                  <path d="M6 10.5l2.6 2.6L14 7.6" pathLength={1} />
                </svg>
                Thanks. Your details are with us and we will reply by email.
              </p> : null}
            {status.kind === "mail" ? (
              <>
                <p>
                  Your email app should open with these details ready to send. If it does not, copy them and email{" "}
                  {site.email}.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText(status.details).then(
                      () => setCopied("Copied"),
                      () => setCopied("Copy failed, select the text above"),
                    )
                  }
                >
                  {copied}
                </button>
              </>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
