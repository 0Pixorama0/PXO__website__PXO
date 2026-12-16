import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/posts-db";
import { SITE_URL } from "@/lib/site-url";
import { policies, LEGAL_UPDATED_ISO } from "@/lib/legal";

/* Posts are DB-backed now — without this the sitemap would freeze at
   whatever existed during the last build. */
export const dynamic = "force-dynamic";

/* Page edit dates. A build timestamp told Google every page changed on every
   deploy, so it stopped trusting lastmod altogether. */
const PAGE_UPDATED = {
  home: "2026-12-14",
  products: "2026-09-09",
} as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const posts = await publishedPosts().catch(() => []); // a database outage must not take the sitemap down
  const newest = posts.reduce(
    (latest, p) => (p.date > latest ? p.date : latest),
    posts[0]?.date ?? PAGE_UPDATED.home,
  );

  return [
    {
      url: `${base}/`,
      lastModified: new Date(PAGE_UPDATED.home),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/products`,
      lastModified: new Date(PAGE_UPDATED.products),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/blog`,
      lastModified: new Date(newest),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${base}/news`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.5,
    },
    {
      url: `${base}/legal`,
      lastModified: new Date(LEGAL_UPDATED_ISO),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...policies.map((x) => ({
      url: `${base}${x.href}`,
      lastModified: new Date(x.updatedIso),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
