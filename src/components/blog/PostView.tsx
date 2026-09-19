"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LinkedIn } from "../Icons";
import {
  type Post,
  extractHeadings,
  formatDate,
  isEditor,
  readingTime,
  renderMarkdown,
} from "@/lib/blog";

export function PostView({ slug, initial = null }: { slug: string; initial?: Post | null }) {
  const [post, setPost] = useState<Post | null | undefined>(initial ?? undefined);
  const [editor, setEditor] = useState(false);
  const [more, setMore] = useState<Post[]>([]);

  useEffect(() => {
    setEditor(isEditor());
    (async () => {
      const [postRes, listRes] = await Promise.all([
        fetch(`/api/posts/${slug}`).catch(() => null),
        fetch("/api/posts").catch(() => null),
      ]);
      setPost(postRes?.ok ? (await postRes.json()).post : null);
      const list: Post[] = listRes?.ok ? (await listRes.json()).posts : [];
      setMore(list.filter((x) => x.slug !== slug).slice(0, 3));
    })();
  }, [slug]);

  const headings = useMemo(() => (post ? extractHeadings(post.body) : []), [post]);
  const [activeId, setActiveId] = useState<string | null>(null);

  /* Highlights the TOC entry for whichever H2 is currently under the sticky
     nav — a thin band starting just below it is the "active" trigger zone,
     matching how the same offset positions the sticky TOC itself. */
  useEffect(() => {
    if (!headings.length) return;
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings, post]);

  if (post === undefined) return <section className="post"><div className="wrap" /></section>;

  if (!post) {
    return (
      <section className="post">
        <div className="wrap">
          <div className="cmp__denied">
            <b>That post does not exist.</b>
            <span>It may have been deleted, or the link is wrong.</span>
            <Link href="/blog" className="btn btn--brand">
              Back to blog <ArrowRight className="arw" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  /* A draft is editor-only. Readers get the same answer as a missing post
     rather than a hint that something unpublished exists. */
  if (post.status === "draft" && !editor) {
    return (
      <section className="post">
        <div className="wrap">
          <div className="cmp__denied">
            <b>That post is not published.</b>
            <Link href="/blog" className="btn btn--brand">
              Back to blog <ArrowRight className="arw" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="post">
      <div className="wrap wrap--narrow">
        <Link href="/blog" className="cmp__back">
          Back to blog
        </Link>

        <div className="post__meta">
          <span>{formatDate(post.date)}</span>
          <span className="pcard__dot" />
          <span>{readingTime(post.body)} min read</span>
          {post.status === "draft" ? <span className="post__draft">Draft</span> : null}
          {editor ? (
            <Link className="post__edit" href={`/blog/edit/${post.slug}`}>
              Edit
            </Link>
          ) : null}
        </div>

        <h1 className="post__t">{post.title}</h1>
        <p className="post__sub">{post.subtitle}</p>

        <div className="post__byline">
          {post.authorAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element -- arbitrary external URL, not in next/image's allowed hosts
            <img src={post.authorAvatar} alt="" width={32} height={32} className="post__avatar" />
          ) : null}
          <span className="post__author">{post.author}</span>
          {post.authorLinkedin ? (
            <a
              href={post.authorLinkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${post.author} on LinkedIn`}
              className="post__authorLi"
            >
              <LinkedIn width={15} height={15} />
            </a>
          ) : null}
        </div>

        <div className="post__tags">
          {post.tags.map((t) => (
            <i key={t}>{t}</i>
          ))}
        </div>
      </div>

      <div className="post__bodywrap">
        {/* Same wrap/wrap--narrow as the title block above, so the image and
            article sit in the identical centered column — not a width the
            TOC's presence can shift. */}
        <div className="wrap wrap--narrow">
          <div className="post__cover">
            <Image
              src={post.cover}
              alt={post.coverAlt || ""}
              fill
              priority
              sizes="760px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <article
            className="prose"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
          />
        </div>

        {headings.length ? (
          <aside className="post__toc">
            <p className="post__tocT">On this page</p>
            <nav>
              {headings.map((h) => (
                <a key={h.id} href={`#${h.id}`} className={h.id === activeId ? "is-active" : ""}>
                  {h.text}
                </a>
              ))}
            </nav>
          </aside>
        ) : null}
      </div>

      {more.length ? (
        <div className="wrap">
          <div className="post__more">
            <h2 className="post__moreT">Keep reading</h2>
            <div className="post__moreGrid">
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="post__moreCard">
                  <span className="post__moreDate">{formatDate(p.date)}</span>
                  <b>{p.title}</b>
                  <span className="post__moreX">{p.subtitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
