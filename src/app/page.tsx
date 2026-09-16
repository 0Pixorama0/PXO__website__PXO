import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Marquee } from "@/components/sections/Marquee";
import { Positioning } from "@/components/sections/Positioning";
import { Capabilities } from "@/components/sections/Capabilities";
import { Methodology } from "@/components/sections/Methodology";
import { Impact } from "@/components/sections/Impact";
import { Industries } from "@/components/sections/Industries";
import { Engagement } from "@/components/sections/Engagement";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonial } from "@/components/sections/Testimonial";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="main">
        <Hero />
        <TrustBar />
        <Marquee />
        <Positioning />
        <Capabilities />
        <Methodology />
        <Impact />
        <Industries />
        <Engagement />
        <TechStack />
        <Testimonial />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
