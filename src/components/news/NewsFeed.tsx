"use client";

import { useMemo, useState } from "react";
import type { NewsItem } from "@/lib/news";

function ago(iso: string) {
  const m = Math.max(1, Math.round((Date.now() - +new Date(iso)) / 60000));
  if (m < 60) return `${m}m ago`;
  if (m < 1440) return `${Math.round(m / 60)}h ago`;
  return `${Math.round(m / 1440)}d ago`;
}

function host(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

/* Stories the agent wrote up open their page on this site; the rest go
   straight to the source in a new tab. */
const link = (n: NewsItem) =>
  n.slug && n.take
    ? { href: `/news/${n.slug}` }
    : ({ href: n.url, target: "_blank", rel: "noopener noreferrer" } as const);

/* Remote thumbnails from arbitrary hosts, so plain <img>; stories without one
   get a branded tile with their topic instead of a blank box. */
function Thumb({ n, className }: { n: NewsItem; className: string }) {
  return (
    <a className={`${className} nthumb`} {...link(n)} tabIndex={-1} aria-hidden>
      {n.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={n.image} alt="" loading="lazy" />
      ) : (
        <span className="nthumb__fallback">{n.keyword}</span>
      )}
    </a>
  );
}

function Meta({ n }: { n: NewsItem }) {
  const h = host(n.url);
  return (
    <div className="nmeta">
      {h && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://www.google.com/s2/favicons?domain=${h}&sz=32`} alt="" width={16} height={16} />
      )}
      <b>{n.source}</b>
      <span className="pcard__dot" />
      <time dateTime={n.date} suppressHydrationWarning>
        {ago(n.date)}
      </time>
      {n.trending && <span className="nmeta__hot">Trending</span>}
    </div>
  );
}

export function NewsFeed({ items, updated }: { items: NewsItem[]; updated: string }) {
  const [topic, setTopic] = useState("All");

  const topics = useMemo(() => {
    const c: Record<string, number> = {};
    items.forEach((n) => (c[n.keyword] = (c[n.keyword] ?? 0) + 1));
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const trends = useMemo(
    () => [...new Set(items.flatMap((n) => (n.trending ? [n.trending] : [])))],
    [items]
  );

  const shown = topic === "All" ? items : items.filter((n) => n.keyword === topic);
  // Lead slots go to stories with a picture so the top of the page never looks empty.
  const withImg = shown.filter((n) => n.image);
  const lead = withImg.slice(0, 3);
  const rest = shown.filter((n) => !lead.includes(n));

  return (
    <section className="blog news">
      <div className="wrap">
        <div className="news__head">
          <span className="eyebrow">News</span>
          <span className="news__live" suppressHydrationWarning>
            <i /> Live · updated {ago(updated)}
          </span>
        </div>
        <h1 className="blog__t">
          What&apos;s moving <span className="gt">right now.</span>
        </h1>
        <p className="blog__d">
          The latest on AI tools, search and SEO, and web and app development, refreshed every 15 minutes.
        </p>

        {trends.length > 0 && (
          <div className="news__trends">
            <b>Trending searches</b>
            {trends.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}

        <div className="news__chips" role="tablist" aria-label="Filter by topic">
          {[["All", items.length] as const, ...topics].map(([t, c]) => (
            <button
              key={t}
              role="tab"
              aria-selected={topic === t}
              className={`news__chip ${topic === t ? "is-on" : ""}`}
              onClick={() => setTopic(t)}
            >
              {t} <small>{c}</small>
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="blog__d">No fresh stories right now. Check back shortly.</p>
        ) : (
          <>
            {lead.length > 0 && (
              <div className="news__lead">
                {lead.map((n, i) => (
                  <article key={n.url} className={`nlead ${i === 0 ? "nlead--main" : ""}`}>
                    <Thumb n={n} className="nlead__img" />
                    <div className="nlead__body">
                      <span className="nlead__tag">{n.keyword}</span>
                      <h2 className="nlead__t">
                        <a {...link(n)}>
                          {n.title}
                        </a>
                      </h2>
                      {i === 0 && (n.why ?? n.summary) && <p className="nlead__x">{n.why ?? n.summary}</p>}
                      <Meta n={n} />
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="news__cols">
              <div className="news__list">
                {rest.map((n) => (
                  <article key={n.url} className={`nrow ${n.image ? "" : "nrow--text"}`}>
                    {n.image && <Thumb n={n} className="nrow__img" />}
                    <div className="nrow__body">
                      <Meta n={n} />
                      <h3 className="nrow__t">
                        <a {...link(n)}>
                          {n.title}
                        </a>
                      </h3>
                      {n.summary && <p className="nrow__x">{n.summary}</p>}
                      {n.why && (
                        <p className="nrow__why">
                          <b>Why it matters</b> {n.why}
                        </p>
                      )}
                      <span className="nrow__tag">{n.keyword}</span>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="news__side">
                <h2 className="news__side-t">Latest</h2>
                <ol className="ntime">
                  {shown.slice(0, 5).map((n) => (
                    <li key={n.url}>
                      <time dateTime={n.date} suppressHydrationWarning>
                        {ago(n.date)}
                      </time>
                      <a {...link(n)}>
                        {n.title}
                      </a>
                      <small>{n.source}</small>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
