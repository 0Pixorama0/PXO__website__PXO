import type { ReactNode } from "react";
import { HomeShell } from "./HomeShell";
import { Header } from "./Header";
import { HomeFooter } from "./Sections";
import { ContactBubbles } from "@/components/ContactBubbles";
import { archivo } from "@/lib/fonts";

/* The homepage frame (header, footer, Archivo, smooth scroll) for any other
   page, so the whole site shares one look. `className` styles <main>. */
export function SiteFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <>
      <HomeShell className={archivo.variable}>
        <Header base="/" />
        <main id="main" className={className}>
          {children}
        </main>
        <HomeFooter base="/" />
      </HomeShell>
      <ContactBubbles />
    </>
  );
}
