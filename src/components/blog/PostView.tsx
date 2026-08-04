"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../Icons";
import {
  type Post,
  formatDate,
  getPost,
  isEditor,
  publishedPosts,
  readingTime,
  renderMarkdown,
} from "@/lib/blog";

export function PostView({ slug, initial = null }: { slug: string; initial?: Post | null }) {
  const [post, setPost] = useState<Post | null | undefined>(initial ?? undefined);
  const [editor, setEditor] = useState(false);
  const [more, setMore] = useState<Post[]>([]);

  useEffect(() => {
    const p = getPost(slug);
    setEditor(isEditor());
    setPost(p ?? null);
    setMore(publishedPosts().filter((x) => x.slug !== slug).slice(0, 3));
  }, [slug]);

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

        <div className="post__tags">
          {post.tags.map((t) => (
            <i key={t}>{t}</i>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="post__cover">
          <Image
            src={post.cover}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 92vw, 900px"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>

      <div className="wrap wrap--narrow">
        <article
          className="prose"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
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
