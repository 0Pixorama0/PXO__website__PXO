import type { Metadata } from "next";
import { About, Faq, HomeFooter, Process, Services } from "@/components/home/Sections";
import { Contact } from "@/components/home/Contact";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { HomeShell } from "@/components/home/HomeShell";
import { Products } from "@/components/home/Products";
import s from "@/components/home/home.module.css";
import { ContactBubbles } from "@/components/ContactBubbles";
import { JsonLd } from "@/components/JsonLd";
import { archivo } from "@/lib/fonts";

const title = "Pixorama | AI software development company";
const ogTitle = "Pixorama | AI software, built to ship";
const description =
  "Pixorama designs, builds and runs production AI, cloud platforms and secure systems for growing businesses. You own all of the code and IP.";
const image = { url: "/og-home.png", width: 1200, height: 630, alt: "Pixorama: AI software, built to ship" };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: ogTitle,
    description,
    url: "https://pixoramagroup.com",
    siteName: "Pixorama",
    locale: "en_US",
    type: "website",
    images: [image],
  },
  twitter: { card: "summary_large_image", title: ogTitle, description, images: [image.url] },
};

export default function Home() {
  return (
    <>
      <JsonLd />
      <HomeShell className={archivo.variable}>
        <aside aria-label="Announcement">
          <a className={s.ann} href="https://ai.pixoramagroup.com">
            New: PXO AI is live. Design, deploy and run AI voice and chat agents. <u>See PXO AI</u>
          </a>
        </aside>
        <Header />
        <main id="main">
          <Hero />
          <Services />
          <Products />
          <About />
          <Process />
          <Faq />
          <Contact />
        </main>
        <HomeFooter />
      </HomeShell>
      <ContactBubbles />
    </>
  );
}
