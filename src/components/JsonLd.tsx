import { site, capabilities, faqs } from "@/lib/content";

/* Structured data for the homepage. Rendered server-side so crawlers and
   rich-result parsers read it on first fetch. Facts mirror content.ts. */
export function JsonLd() {
  const url = `https://${site.domain}`;
  const description =
    "Pixorama designs, builds, and operates cloud, AI, and security platforms that turn complex business goals into shipped, scalable software.";

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: "Pixorama",
        url,
        logo: {
          "@type": "ImageObject",
          url: `${url}/logo-512.png`,
          width: 512,
          height: 512,
        },
        image: `${url}/og.png`,
        description,
        foundingDate: String(site.founded),
        email: site.email,
        contactPoint: {
          "@type": "ContactPoint",
          email: site.email,
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: "Pixorama",
        description,
        inLanguage: "en",
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#service`,
        name: "Pixorama",
        url,
        image: `${url}/og.png`,
        description,
        areaServed: "Worldwide",
        provider: { "@id": `${url}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software engineering services",
          itemListElement: capabilities.map((c) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: c.name,
              description: c.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
