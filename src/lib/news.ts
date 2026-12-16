import "server-only";

import keywords from "../../agent/keywords.json";

/* ============================================================
   NEWS FEED — Google Trends + Google News + Bing News.

   Normally read from the MongoDB `news` collection, which agent/news_agent.py
   fills every 15 min with AI-scored stories. When that's empty or unreachable
   the feeds below are fetched live instead, so the page never goes blank.

   /news is ISR: Next re-runs this at most every REVALIDATE seconds on the
   next visit, and the agent can rebuild it sooner via /api/revalidate.
   Edit agent/keywords.json to steer what the feed covers.
   ============================================================ */

export const REVALIDATE = 900; // 15 min

export const KEYWORDS: string[] = keywords;

/* Trending searches per region; only the ones matching KEYWORDS are kept. */
const TREND_GEOS = ["US", "AU", "GB"];

export type NewsItem = {
  title: string;
  url: string;
  source: string;
  date: string; // ISO
  summary?: string;
  image?: string;
  keyword: string;
  trending?: string; // the Google Trends search this came from
  why?: string; // the agent's "why it matters" line
  // Set by the agent on stories that get their own /news/<slug> page (any
  // story with a `take`). `brief` exists only when the article could be read.
  slug?: string;
  brief?: string[];
  take?: string;
  consider?: string[];
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e: string) =>
      e[0] === "#"
        ? String.fromCodePoint(parseInt(e.slice(e[1] === "x" ? 2 : 1), e[1] === "x" ? 16 : 10))
        : ENTITIES[e] ?? m
    )
    .trim();
}

// ponytail: regex RSS parsing, fine for Google's flat feeds; swap for an XML parser if a feed nests.
const blocks = (xml: string, name: string) =>
  [...xml.matchAll(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g"))].map((m) => m[1]);
const tag = (xml: string, name: string) =>
  decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "");

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/* Same rules as agent/news_agent.py: every word of the keyword, in any order,
   as the start of a word ("Google core update" matches "Google's March core
   updates"), with a plural "s" dropped. All-caps words are acronyms and match
   case-sensitively, so "SEO" doesn't hit the surname Seo. */
function keywordMatcher(k: string) {
  const words = k.split(/\s+/).map((w) => {
    const upper = w === w.toUpperCase();
    const stem = w.length > 3 && w.endsWith("s") && !upper ? w.slice(0, -1) : w;
    return new RegExp(`\\b${esc(stem)}`, upper ? "" : "i");
  });
  return { test: (text: string) => words.every((re) => re.test(text)) };
}
const KEYWORD_RES = KEYWORDS.map((k) => [k, keywordMatcher(k)] as const);
const matchKeyword = (text: string) => KEYWORD_RES.find(([, re]) => re.test(text))?.[0];

async function get(url: string) {
  const res = await fetch(url, { next: { revalidate: REVALIDATE } }).catch(() => null);
  return res?.ok ? res.text() : "";
}

function toIso(d: string) {
  const t = new Date(d);
  return Number.isNaN(+t) ? new Date().toISOString() : t.toISOString();
}

/* Google News RSS: minutes fresh, but no summary or image. Titles end in
   " - Source". */
export function parseGoogleNews(xml: string, keyword: string): NewsItem[] {
  const re = KEYWORD_RES.find(([k]) => k === keyword)![1];
  return blocks(xml, "item").flatMap((it) => {
    const source = tag(it, "source");
    let title = tag(it, "title");
    if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -source.length - 3);
    if (!re.test(title)) return [];
    return [{ title, url: tag(it, "link"), source, date: toIso(tag(it, "pubDate")), keyword }];
  });
}

/* Bing News RSS: lags Google by hours, but carries a summary and a thumbnail.
   Links are Bing click-trackers wrapping the real article in ?url=. */
export function parseNews(xml: string, keyword: string): NewsItem[] {
  // Bing's quoted search is loose; keep only stories that actually mention the keyword.
  const re = KEYWORD_RES.find(([k]) => k === keyword)![1];
  return blocks(xml, "item").flatMap((it) => {
    if (!re.test(`${tag(it, "title")} ${tag(it, "description")}`)) return [];
    const link = tag(it, "link");
    const thumb = tag(it, "News:Image");
    return [{
      title: tag(it, "title"),
      url: new URL(link, "https://www.bing.com").searchParams.get("url") ?? link,
      source: tag(it, "News:Source").replace(/ on MSN$/, ""),
      date: toIso(tag(it, "pubDate")),
      summary: tag(it, "description") || undefined,
      // Width only: asking Bing for a height pads the image with white rows.
      image: thumb ? `${thumb.replace(/^http:/, "https:")}&w=800` : undefined,
      keyword,
    }];
  });
}

export function parseTrends(xml: string): NewsItem[] {
  return blocks(xml, "item").flatMap((it) => {
    const trend = tag(it, "title");
    const date = toIso(tag(it, "pubDate"));
    return blocks(it, "ht:news_item").flatMap((n) => {
      const title = tag(n, "ht:news_item_title");
      const keyword = matchKeyword(`${trend} ${title}`);
      if (!keyword) return [];
      return [{
        title,
        url: tag(n, "ht:news_item_url"),
        source: tag(n, "ht:news_item_source"),
        date,
        image: tag(n, "ht:news_item_picture") || undefined,
        keyword,
        trending: trend,
      }];
    });
  });
}

/* Google's fresh, image-less stories crowd out Bing's older ones, so the
   newest few with a picture are kept regardless to fill the lead slots. */
function withLeadPictures(all: NewsItem[], limit: number): NewsItem[] {
  const top = all.slice(0, limit);
  const pics = all.filter((n) => n.image && !top.includes(n)).slice(0, 12);
  return [...top, ...pics];
}

type NewsDoc = Omit<NewsItem, "date"> & { _id: string; date: Date; score: number };

/* Agent stories matching `filter`, newest first. Returns [] rather than
   throwing so a missing or unreachable database falls back to live feeds. */
async function findNews(filter: Record<string, unknown>, limit: number): Promise<NewsItem[]> {
  if (!process.env.MONGODB_URI) return [];
  try {
    const { getDb } = await import("./mongodb");
    const docs = await (await getDb())
      .collection<NewsDoc>("news")
      .find({ score: { $gte: 6 }, ...filter })
      .sort({ date: -1 })
      .limit(limit)
      .toArray();
    return docs.map(({ _id, score, date, ...n }) => ({ ...n, date: date.toISOString() }));
  } catch (e) {
    console.error("news: reading agent stories failed", e);
    return [];
  }
}

async function agentNews(limit: number): Promise<NewsItem[]> {
  return withLeadPictures(await findNews({}, 200), limit);
}

/* One story for /news/<slug>, or null once it has expired (or never had a page). */
export async function getStory(slug: string): Promise<NewsItem | null> {
  const [story] = await findNews({ slug, take: { $exists: true } }, 1);
  return story ?? null;
}

/* Other on-site stories on the same topic, for the "More on" list. */
export async function relatedStories(story: NewsItem, limit = 4): Promise<NewsItem[]> {
  return findNews({ keyword: story.keyword, slug: { $ne: story.slug }, take: { $exists: true } }, limit);
}

export async function latestNews(limit = 80): Promise<NewsItem[]> {
  const stored = await agentNews(limit);
  return stored.length ? stored : liveNews(limit);
}

async function liveNews(limit: number): Promise<NewsItem[]> {
  const feeds = await Promise.all([
    ...TREND_GEOS.map(async (g) => parseTrends(await get(`https://trends.google.com/trending/rss?geo=${g}`))),
    ...KEYWORDS.map(async (k) =>
      parseNews(
        await get(`https://www.bing.com/news/search?format=rss&setmkt=en-US&setlang=en-US&qft=sortbydate%3d%221%22&q=${encodeURIComponent(k)}`),
        k
      )
    ),
    ...KEYWORDS.map(async (k) =>
      parseGoogleNews(
        await get(`https://news.google.com/rss/search?q=${encodeURIComponent(`${k} when:1d`)}&hl=en-US&gl=US&ceid=US:en`),
        k
      )
    ),
  ]);

  // Order matters for the dedupe: trending copies win, then Bing's (it has a picture).
  const seen = new Set<string>();
  const all = feeds
    .flat()
    .filter((n) => {
      const key = n.title.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!n.url || !key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return withLeadPictures(all, limit);
}
