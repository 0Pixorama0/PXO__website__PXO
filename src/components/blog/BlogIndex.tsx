"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Plus, Search, Trash } from "../Icons";
import { type Post, formatDate, isEditor, readingTime, signIn, signOut } from "@/lib/blog";

type Sort = "newest" | "oldest" | "shortest";

/* `initial` is rendered on the server so the page is never blank and crawlers
   see real posts. The client then merges any local edits over it. */
export function BlogIndex({ initial = [] }: { initial?: Post[] }) {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>(initial);
  const [tags, setTags] = useState<string[]>(
    [...new Set(initial.flatMap((p) => p.tags))].sort()
  );
  const [editor, setEditor] = useState(false);
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [gate, setGate] = useState(false);
  const [pass, setPass] = useState("");
  const [passErr, setPassErr] = useState(false);

  /* The server decides what's included (drafts only for an authed editor
     session) based on the httpOnly cookie sent with the request — the
     client doesn't tell it who's asking. */
  const load = async () => {
    const res = await fetch("/api/posts").catch(() => null);
    const list: Post[] = res?.ok ? (await res.json()).posts : [];
    setPosts(list);
    setTags([...new Set(list.flatMap((p) => p.tags))].sort());
  };

  useEffect(() => {
    setEditor(isEditor());
    load();
  }, []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = posts.filter((p) => {
      const inTag = tag === "All" || p.tags.includes(tag);
      const inText =
        !needle ||
        (p.title + " " + p.subtitle + " " + p.tags.join(" ")).toLowerCase().includes(needle);
      return inTag && inText;
    });
    if (sort === "oldest") list = [...list].sort((a, b) => +new Date(a.date) - +new Date(b.date));
    if (sort === "shortest")
      list = [...list].sort((a, b) => readingTime(a.body) - readingTime(b.body));
    return list;
  }, [posts, tag, q, sort]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: posts.length };
    tags.forEach((t) => (m[t] = posts.filter((p) => p.tags.includes(t)).length));
    return m;
  }, [posts, tags]);

  async function attempt() {
    if (await signIn(pass)) {
      setEditor(true);
      load();
      setGate(false);
      setPass("");
      setPassErr(false);
    } else setPassErr(true);
  }

  return (
    <>
      <section className="blog">
        <div className="wrap">
          <div className="blog__head">
            <div>
              <span className="eyebrow">Writing</span>
              <h1 className="blog__t">
                Notes from <span className="gt">the build.</span>
              </h1>
              <p className="blog__d">
                What we have learned shipping cloud, AI, mobile and security platforms. Written by
                the people who did the work.
              </p>
            </div>

            <div className="blog__actions">
              {editor ? (
                <>
                  <button className="btn btn--brand" onClick={() => router.push("/blog/new")}>
                    <Plus width={16} height={16} /> New post
                  </button>
                  <button
                    className="btn btn--ghost"
                    onClick={async () => {
                      await signOut();
                      setEditor(false);
                      load();
                    }}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <button className="btn btn--ghost" onClick={() => setGate(true)}>
                  Editor sign in
                </button>
              )}
            </div>
          </div>

          {editor ? (
            <div className="blog__mode">
              <Check width={16} height={16} />
              <b>Editor mode active.</b>
              <span>Drafts are visible to you here. Changes save immediately to the live site.</span>
            </div>
          ) : null}

          <div className="blog__bar">
            <div className="blog__cats">
              {["All", ...tags].map((t) => (
                <button key={t} className={`bchip ${tag === t ? "is-on" : ""}`} onClick={() => setTag(t)}>
                  {t}
                  <i>{counts[t] ?? 0}</i>
                </button>
              ))}
            </div>

            <label className="blog__search">
              <Search width={16} height={16} />
              <input
                type="search"
                value={q}
                placeholder="Search articles"
                onChange={(e) => setQ(e.target.value)}
              />
            </label>

            <select
              className="blog__sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              aria-label="Sort articles"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="shortest">Shortest read</option>
            </select>
          </div>

          {shown.length ? (
            <div className="blog__grid">
              {shown.map((p) => (
                <article className="pcard" key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="pcard__media">
                    <Image
                      src={p.cover}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 90vw, 30vw"
                      style={{ objectFit: "cover" }}
                    />
                    {p.status === "draft" ? <span className="pcard__draft">Draft</span> : null}
                  </Link>

                  <div className="pcard__body">
                    <div className="pcard__meta">
                      <span>{formatDate(p.date)}</span>
                      <span className="pcard__dot" />
                      <span>{readingTime(p.body)} min read</span>

                      {editor ? (
                        <span className="pcard__admin">
                          <Link
                            className="iconbtn-s"
                            aria-label={`Edit ${p.title}`}
                            href={`/blog/edit/${p.slug}`}
                          >
                            Edit
                          </Link>
                          <button
                            aria-label={`Delete ${p.title}`}
                            className="iconbtn-s is-danger"
                            onClick={async () => {
                              if (confirm(`Delete "${p.title}"? This cannot be undone.`)) {
                                await fetch(`/api/posts/${p.slug}`, { method: "DELETE" });
                                load();
                              }
                            }}
                          >
                            <Trash width={13} height={13} />
                          </button>
                        </span>
                      ) : null}
                    </div>

                    <h2 className="pcard__t">
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h2>
                    <p className="pcard__x">{p.subtitle}</p>

                    <div className="pcard__foot">
                      <span className="pcard__author">{p.author}</span>
                      <span className="pcard__tags">
                        {p.tags.map((t) => (
                          <i key={t}>{t}</i>
                        ))}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="blog__empty">
              <b>Nothing matches that.</b>
              <span>{q ? `No article mentions "${q}".` : `No article is tagged ${tag}.`}</span>
              <button
                className="btn btn--ghost"
                onClick={() => {
                  setQ("");
                  setTag("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {gate ? (
        <div className="bmodal" onClick={(e) => e.target === e.currentTarget && setGate(false)}>
          <div className="bmodal__p">
            <h2>Editor sign in</h2>
            <p className="bmodal__note">
              Signs you in with a server-verified session — the passphrase itself is still a shared
              secret, so don&rsquo;t reuse it anywhere sensitive.
            </p>
            <input
              className="binput"
              type="password"
              value={pass}
              autoFocus
              placeholder="Passphrase"
              onChange={(e) => {
                setPass(e.target.value);
                setPassErr(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && attempt()}
            />
            {passErr ? <p className="cmp__err">That passphrase is not right.</p> : null}
            <div className="bmodal__foot">
              <button className="btn btn--ghost" onClick={() => setGate(false)}>
                Cancel
              </button>
              <button className="btn btn--brand" onClick={attempt}>
                Sign in
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
