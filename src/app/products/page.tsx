import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { Cta } from "@/components/sections/Cta";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { ContactBubbles } from "@/components/ContactBubbles";
import { AppMock } from "@/components/AppMock";
import { Reveal } from "@/components/Motion";
import { ArrowRight } from "@/components/Icons";
import { productHero, productFeatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "PXO AI is Pixorama's platform for building, deploying, and operating AI voice and chat agents, held to enterprise reliability, security, and observability standards.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "PXO AI · Pixorama Products",
    description:
      "AI voice agents that sound human and get real work done. Built to the Pixorama engineering standard.",
    url: "https://pixoramagroup.com/products",
    type: "website",
    images: [
      {
        url: "/og-products.png",
        width: 1200,
        height: 630,
        alt: "PXO AI: AI voice agents that sound human, by Pixorama",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PXO AI · Pixorama Products",
    description: "AI voice agents that sound human and get real work done.",
    images: ["/og-products.png"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="prodhero">
          <div className="hero__bg" aria-hidden="true" />
          <div className="wrap wrap-wide prodhero__in">
            <div className="prodhero__left">
              <span className="eyebrow">{productHero.eyebrow}</span>
              <div className="prodhero__mark">
                <span className="prodhero__name">{productHero.name}</span>
                <span className="chip">{productHero.status}</span>
              </div>
              <h1>{productHero.tagline}</h1>
              <p className="lead" style={{ marginTop: 22 }}>
                {productHero.description}
              </p>
              <div className="hero__cta">
                <a href="https://ai.pixoramagroup.com" className="btn btn--brand">
                  Try PXO AI <ArrowRight className="arw" />
                </a>
                <a href="/#capabilities" className="btn btn--ghost">
                  Explore our services
                </a>
              </div>
            </div>

            <div className="prodhero__right">
              <div className="prodhero__stage">
                <AppMock />
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <Reveal className="head head--center">
              <span className="eyebrow eyebrow--center">What it does</span>
              <h2 className="h2">
                Built like everything <span className="gt">we ship.</span>
              </h2>
              <p className="lead">
                The same reliability, security, and craft we bring to client platforms, turned into a
                product of our own.
              </p>
            </Reveal>

            <div className="prodfeat">
              {productFeatures.map((f, i) => (
                <Reveal className="prodfeat__card" key={f.title} delay={(i % 3) * 80} as="div">
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ProductGrid />

        <Cta />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
