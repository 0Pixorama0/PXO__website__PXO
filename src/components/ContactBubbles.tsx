"use client";

/* Two persistent ways to reach a human, pinned bottom-right.
   The WhatsApp number is never printed anywhere on the site; the link
   carries it so a visitor can start a chat without reading digits off a page. */

import { useEffect, useState } from "react";
import { Mail, WhatsApp } from "./Icons";
import { site } from "@/lib/content";

export function ContactBubbles() {
  const [shown, setShown] = useState(false);

  /* Hold them back until the visitor has actually started reading, so they
     do not cover the hero on arrival. On phones the pair would sit on top of
     the text column, so there they step aside while the reader scrolls down
     and come back on any scroll up, or at the end of the page. */
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 720px)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const past = y > 420;
      if (!narrow.matches) setShown(past);
      else {
        const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 80;
        if (Math.abs(y - last) > 6) setShown(past && (y < last || atEnd));
        else if (atEnd) setShown(past);
      }
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`bubbles ${shown ? "is-in" : ""}`} aria-hidden={!shown}>
      <a
        className="bubble bubble--wa"
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Pixorama on WhatsApp"
        tabIndex={shown ? 0 : -1}
      >
        <WhatsApp width={22} height={22} />
        <span className="bubble__tip">Chat on WhatsApp</span>
      </a>

      <a
        className="bubble bubble--mail"
        href={`mailto:${site.email}`}
        aria-label={`Email Pixorama at ${site.email}`}
        tabIndex={shown ? 0 : -1}
      >
        <Mail width={21} height={21} />
        <span className="bubble__tip">Email us</span>
      </a>
    </div>
  );
}
