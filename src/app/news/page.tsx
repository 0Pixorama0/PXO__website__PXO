import type { Metadata } from "next";
import { SiteFrame } from "@/components/home/SiteFrame";
import b from "@/components/blog/blog.module.css";
import n from "@/components/news/news.module.css";
import { NewsFeed } from "@/components/news/NewsFeed";
import { latestNews } from "@/lib/news";

/* Must be a literal for Next's static analysis; keep in sync with REVALIDATE
   in lib/news.ts. Rebuilt on the first visit after it goes stale. */
export const revalidate = 900;

export const metadata: Metadata = {
  title: "News",
  description: "The latest news on AI tools, search and SEO, and web and app development.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const items = await latestNews();
  return (
    <SiteFrame className={`${b.bp} ${n.np}`}>
      <NewsFeed items={items} updated={new Date().toISOString()} />
    </SiteFrame>
  );
}
