import { site, capabilities, faqs } from "@/lib/content";
import type { Post } from "@/lib/blog";

/* "<" is escaped so post text can never close the script tag early. */
const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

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
        legalName: site.legalName,
        url,
        logo: {
          "@type": "ImageObject",
          url: `${url}/logo-512.png`,
          width: 512,
          height: 512,
        },
        image: `${url}/og-home.png`,
        description,
        foundingDate: String(site.founded),
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        sameAs: [site.linkedinHref, site.instagramHref],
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
        image: `${url}/og-home.png`,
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
      dangerouslySetInnerHTML={{ __html: toJsonLd(graph) }}
    />
  );
}

/* Structured data for a single blog post. */
export function BlogPostingJsonLd({ post }: { post: Post }) {
  const url = `https://${site.domain}`;
  /* A named person with a LinkedIn gets Person + sameAs; the generic
     "Pixorama" byline stays an Organization pointing at the site itself. */
  const author =
    post.author !== "Pixorama" || post.authorLinkedin
      ? {
          "@type": "Person",
          name: post.author,
          ...(post.authorLinkedin ? { sameAs: [post.authorLinkedin] } : {}),
        }
      : { "@type": "Organization", name: post.author, url };

  const graph = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}/blog/${post.slug}#post`,
    mainEntityOfPage: `${url}/blog/${post.slug}`,
    headline: post.title,
    description: post.subtitle,
    image: new URL(post.cover, url).href,
    datePublished: post.date,
    dateModified: post.date,
    author,
    publisher: { "@id": `${url}/#organization` },
    keywords: post.tags.join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd(graph) }}
    />
  );
}
