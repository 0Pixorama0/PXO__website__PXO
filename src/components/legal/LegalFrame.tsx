import { Fragment, type CSSProperties, type ReactNode } from "react";
import { HomeShell } from "@/components/home/HomeShell";
import { Header } from "@/components/home/Header";
import { HomeFooter } from "@/components/home/Sections";
import { ContactBubbles } from "@/components/ContactBubbles";
import { archivo } from "@/lib/fonts";
import { LegalReveal } from "./LegalReveal";
import t from "./legal.module.css";

/* The homepage's frame (header, footer, type, smooth scroll) around a
   legal page, so the policies look and feel like the rest of the site. */
export function LegalFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <HomeShell className={archivo.variable}>
        <Header base="/" />
        <main id="main" className={t.page}>
          <LegalReveal className={t.reveal}>{children}</LegalReveal>
        </main>
        <HomeFooter base="/" />
      </HomeShell>
      <ContactBubbles />
    </>
  );
}

/* Page title with its last word in the brand gradient, as on the homepage. */
export function LegalTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <h1 className={t.title}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className={t.w} style={{ "--k": i } as CSSProperties}>
            <span>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
      <span className={t.w} style={{ "--k": words.length } as CSSProperties}>
        <span>
          <em>{last}</em>
        </span>
      </span>
    </h1>
  );
}
