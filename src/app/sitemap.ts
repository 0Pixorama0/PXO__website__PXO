import type { MetadataRoute } from "next";

const base = "https://pixoramagroup.com";

/* Seeded posts that render server-side (see src/lib/blog.ts). Reader-created
   posts live in the browser only, so they are intentionally not listed. */
const blogSlugs = [
  "shipping-mobile-on-two-platforms",
  "rag-that-survives-contact-with-users",
  "cloud-cost-is-an-architecture-problem",
  "zero-trust-without-stopping-delivery",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/products`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...blogSlugs.map((slug) => ({
      url: `${base}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
