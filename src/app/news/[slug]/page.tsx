import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/home/SiteFrame";
import b from "@/components/blog/blog.module.css";
import n from "@/components/news/news.module.css";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { getStory, relatedStories } from "@/lib/news";
import { formatDate } from "@/lib/blog";

/* Must be a literal for Next's static analysis; matches /news. Pages are
   built on first visit and drop to 404 once the agent's story expires. */
export const revalidate = 900;

/* noindex: these pages are short and AI-assisted, written about other
   outlets' reporting. Kept out of search (and the sitemap) so they never
   count as thin or scaled content against the rest of the site. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  return {
    title: story?.title ?? "Story not found",
    description: story?.why,
    robots: { index: false, follow: true },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();
  const related = await relatedStories(story);

  return (
    <SiteFrame className={`${b.bp} ${n.np}`}>
        <section className="post">
          <div className="wrap wrap--narrow">
            <Link href="/news" className="cmp__back">
              Back to news
            </Link>

            <div className="post__meta">
              <span>{story.source}</span>
              <span className="pcard__dot" />
              <time dateTime={story.date}>{formatDate(story.date)}</time>
              {story.trending && <span className="nmeta__hot">Trending</span>}
            </div>

            <h1 className="post__t">{story.title}</h1>
            {story.why && <p className="post__sub">{story.why}</p>}

            <div className="post__tags">
              <i>{story.keyword}</i>
            </div>
          </div>

          <div className="wrap wrap--narrow nstory">
            {story.image && (
              <div className="post__cover">
                {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail from the source's feed */}
                <img src={story.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}

            <article className="prose">
              {story.brief?.length ? (
                <>
                  <h2>What happened</h2>
                  {story.brief.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <p className="nstory__src">
                    Reported by{" "}
                    <a href={story.url} target="_blank" rel="noopener noreferrer">
                      {story.source}
                    </a>
                  </p>
                </>
              ) : story.summary ? (
                <>
                  <h2>In brief</h2>
                  <blockquote>
                    <p>{story.summary}</p>
                    <p>
                      <cite>{story.source}</cite>
                    </p>
                  </blockquote>
                </>
              ) : null}

              <h2>Our take</h2>
              <p>{story.take}</p>

              {story.consider?.length ? (
                <>
                  <h2>What to consider</h2>
                  <ul>
                    {story.consider.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </article>

            <a className="btn btn--ghost" href={story.url} target="_blank" rel="noopener noreferrer">
              Read the full story on {story.source} <ArrowUpRight width={16} height={16} />
            </a>

            <aside className="nstory__cta">
              <div>
                <b>Want to act on this?</b>
                <span>We build websites, apps and AI products, and handle SEO. Tell us what you&apos;re working on.</span>
              </div>
              <Link href="/#contact" className="btn btn--brand">
                Talk to us <ArrowRight className="arw" />
              </Link>
            </aside>

            <p className="nstory__note">
              The reporting belongs to {story.source}.{" "}
              {story.brief?.length
                ? "This summary, our take and the steps above are written with AI assistance from their article"
                : "Our take and the steps above are written with AI assistance from the headline only"}
              ; read the original for the full story.
            </p>
          </div>

          {related.length > 0 && (
            <div className="wrap">
              <div className="post__more">
                <h2 className="post__moreT">More on {story.keyword}</h2>
                <div className="post__moreGrid">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/news/${r.slug}`} className="post__moreCard">
                      <span className="post__moreDate">
                        {formatDate(r.date)} · {r.source}
                      </span>
                      <b>{r.title}</b>
                      {r.why && <span className="post__moreX">{r.why}</span>}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
    </SiteFrame>
  );
}
