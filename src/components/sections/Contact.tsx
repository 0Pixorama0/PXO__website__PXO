"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "../Motion";
import { Mail, Globe, WhatsApp, ArrowRight, Check } from "../Icons";
import { site } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const type = String(data.get("type") || "");
    const budget = String(data.get("budget") || "");
    const message = String(data.get("message") || "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "An email is required.";
    else if (!emailRe.test(email)) next.email = "That email doesn't look right.";
    if (message.length < 12) next.message = "A little more detail helps us route you well.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = `New project enquiry from ${name}${company ? ` (${company})` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      company && `Company: ${company}`,
      type && `Engagement: ${type}`,
      budget && `Budget: ${budget}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  };

  const clear = (k: keyof Errors) => setErrors((e) => ({ ...e, [k]: undefined }));

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact">
          <Reveal as="div">
            <span className="eyebrow">Let&apos;s build what&apos;s next</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              Give your roadmap an <span className="gt">engineering advantage.</span>
            </h2>
            <p className="lead" style={{ marginTop: 22 }}>
              Tell us the outcome you&apos;re chasing. We&apos;ll bring the architects, engineers,
              and delivery discipline to make it real.
            </p>

            <div className="contact__cards">
              <a className="ccard" href={`mailto:${site.email}`}>
                <span className="ccard__ico">
                  <Mail width={20} height={20} />
                </span>
                <span>
                  <span className="ccard__l">Email</span>
                  <span className="ccard__v">{site.email}</span>
                </span>
              </a>
              <a className="ccard" href={`https://${site.domain}`} target="_blank" rel="noreferrer">
                <span className="ccard__ico">
                  <Globe width={20} height={20} />
                </span>
                <span>
                  <span className="ccard__l">Website</span>
                  <span className="ccard__v">{site.domain}</span>
                </span>
              </a>
              <a className="ccard" href={site.whatsappHref} target="_blank" rel="noreferrer">
                <span className="ccard__ico">
                  <WhatsApp width={20} height={20} />
                </span>
                <span>
                  <span className="ccard__l">WhatsApp</span>
                  <span className="ccard__v">Message us</span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal as="div" delay={100}>
            {sent ? (
              <div className="form">
                <div className="form__success">
                  <div className="form__success-ico">
                    <Check width={26} height={26} />
                  </div>
                  <h3>Thanks. Your enquiry is on its way.</h3>
                  <p>
                    We&apos;ve opened a pre-filled email to our team. A senior lead will get back to
                    you within one business day.
                  </p>
                  <button className="btn btn--ghost btn--sm" style={{ marginTop: 22 }} onClick={() => setSent(false)}>
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="form__row">
                  <div className={`field ${errors.name ? "has-error" : ""}`}>
                    <label htmlFor="name">
                      Name <span className="req">*</span>
                    </label>
                    <input id="name" name="name" type="text" placeholder="Jane Doe" onChange={() => clear("name")} />
                    {errors.name && <span className="field__err">{errors.name}</span>}
                  </div>
                  <div className={`field ${errors.email ? "has-error" : ""}`}>
                    <label htmlFor="email">
                      Work email <span className="req">*</span>
                    </label>
                    <input id="email" name="email" type="email" placeholder="jane@company.com" onChange={() => clear("email")} />
                    {errors.email && <span className="field__err">{errors.email}</span>}
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" placeholder="Company name" />
                  </div>
                  <div className="field">
                    <label htmlFor="type">Engagement</label>
                    <select id="type" name="type" defaultValue="">
                      <option value="" disabled>
                        Select a model
                      </option>
                      <option>Outcome-based project</option>
                      <option>Dedicated squad</option>
                      <option>Specialist augmentation</option>
                      <option>Advisory &amp; architecture</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="budget">Indicative budget</label>
                  <select id="budget" name="budget" defaultValue="">
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option>Under $50k</option>
                    <option>$50k – $150k</option>
                    <option>$150k – $500k</option>
                    <option>$500k+</option>
                    <option>To be discussed</option>
                  </select>
                </div>

                <div className={`field ${errors.message ? "has-error" : ""}`}>
                  <label htmlFor="message">
                    What are you building? <span className="req">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="A few lines on the outcome you're chasing, the current state, and any deadlines."
                    onChange={() => clear("message")}
                  />
                  {errors.message && <span className="field__err">{errors.message}</span>}
                </div>

                <div className="form__foot">
                  <p className="form__note">
                    We&apos;ll only use your details to respond to this enquiry.
                  </p>
                </div>
                <button type="submit" className="btn btn--brand" style={{ marginTop: 12 }}>
                  Send enquiry <ArrowRight className="arw" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
