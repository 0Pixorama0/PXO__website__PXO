"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Lines } from "../Icons";
import {
  COVER_PRESETS,
  type Post,
  type Status,
  isEditor,
  readingTime,
  renderMarkdown,
  slugify,
} from "@/lib/blog";

type Mode = "write" | "preview" | "split";

const TEMPLATE = `Open with the point, in one sentence. Do not warm up.

## The problem as it actually appears

What the reader recognises from their own work.

## What we changed

- The decision
- Why it beat the alternative
- What it cost

> A line worth quoting back.

## What we would do differently

Be specific. This is the part people trust.`;

export function Composer({ slug }: { slug?: string }) {
  const router = useRouter();
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [body, setBody] = useState("");
  const [cover, setCover] = useState(COVER_PRESETS[0]);
  const [coverAlt, setCoverAlt] = useState("");
  const [tags, setTags] = useState("");
  const [author, setAuthor] = useState("Pixorama");
  const [authorAvatar, setAuthorAvatar] = useState("");
  const [authorLinkedin, setAuthorLinkedin] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<Status>("published");
  const [mode, setMode] = useState<Mode>("write");
  const [err, setErr] = useState("");

  useEffect(() => {
    const ok = isEditor();
    setAllowed(ok);
    (async () => {
      if (ok && slug) {
        const res = await fetch(`/api/posts/${slug}`).catch(() => null);
        const p: Post | undefined = res?.ok ? (await res.json()).post : undefined;
        if (p) {
          setTitle(p.title);
          setSubtitle(p.subtitle);
          setBody(p.body);
          setCover(p.cover);
          setCoverAlt(p.coverAlt ?? "");
          setTags(p.tags.join(", "));
          setAuthor(p.author);
          setAuthorAvatar(p.authorAvatar ?? "");
          setAuthorLinkedin(p.authorLinkedin ?? "");
          setDate(p.date);
          setStatus(p.status);
        }
      }
      setReady(true);
    })();
  }, [slug]);

  const minutes = useMemo(() => readingTime(body), [body]);
  const preview = useMemo(() => renderMarkdown(body), [body]);

  /** Wrap or prefix the current selection, the way a real toolbar behaves. */
  function apply(kind: string) {
    const el = areaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const sel = body.slice(start, end);
    const before = body.slice(0, start);
    const after = body.slice(end);

    const wrap = (l: string, r = l, ph = "text") => {
      const inner = sel || ph;
      setBody(before + l + inner + r + after);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start + l.length, start + l.length + inner.length);
      });
    };

    const prefix = (p: string, ph: string) => {
      const lineStart = before.lastIndexOf("\n") + 1;
      const head = body.slice(0, lineStart);
      const rest = body.slice(lineStart);
      const inner = sel || ph;
      const line = sel ? rest.replace(sel, inner) : inner + rest;
      setBody(head + p + line);
      requestAnimationFrame(() => el.focus());
    };

    if (kind === "b") wrap("**", "**", "bold text");
    if (kind === "i") wrap("*", "*", "italic text");
    if (kind === "code") wrap("`", "`", "code");
    if (kind === "link") wrap("[", "](https://)", "link text");
    if (kind === "h2") prefix("## ", "Heading");
    if (kind === "h3") prefix("### ", "Sub-heading");
    if (kind === "quote") prefix("> ", "Something worth quoting");
    if (kind === "ul") prefix("- ", "List item");
    if (kind === "ol") prefix("1. ", "First item");
    if (kind === "template") setBody(body.trim() ? body + "\n\n" + TEMPLATE : TEMPLATE);
  }

  const [saving, setSaving] = useState(false);

  async function publish() {
    if (!title.trim()) return setErr("A post needs a title.");
    if (!subtitle.trim()) return setErr("Add a subtitle. It is what the card shows.");
    if (!body.trim()) return setErr("The body is empty.");

    const list = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!list.length) return setErr("Add at least one tag so the post can be filtered.");

    const post: Post = {
      slug: slug ?? (slugify(title) || `post-${Date.now()}`),
      title: title.trim(),
      subtitle: subtitle.trim(),
      body: body.trim(),
      cover: cover.trim() || COVER_PRESETS[0],
      coverAlt: coverAlt.trim(),
      tags: list,
      author: author.trim() || "Pixorama",
      authorAvatar: authorAvatar.trim() || undefined,
      authorLinkedin: authorLinkedin.trim() || undefined,
      date,
      status,
    };

    setSaving(true);
    const res = await fetch(slug ? `/api/posts/${slug}` : "/api/posts", {
      method: slug ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    }).catch(() => null);
    setSaving(false);

    if (res?.ok) {
      router.push("/blog");
      return;
    }
    if (res?.status === 401) return setErr("Your editor session expired. Sign in again from the blog index.");
    if (res?.status === 409) return setErr("That slug is already used by another post.");
    setErr("Could not save the post. Please try again.");
  }

  if (!ready) return <section className="cmp"><div className="wrap" /></section>;

  if (!allowed) {
    return (
      <section className="cmp">
        <div className="wrap">
          <div className="cmp__denied">
            <h1 className="cmp__h">You are not signed in as an editor.</h1>
            <span>Open the blog and sign in before composing a post.</span>
            <Link href="/blog" className="btn btn--brand">
              Back to blog <ArrowRight className="arw" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cmp">
      <div className="wrap">
        <div className="cmp__top">
          <Link href="/blog" className="cmp__back">
            Back to blog
          </Link>
          <h1 className="cmp__h">{slug ? "Edit post" : "Compose new post"}</h1>
          <span />
        </div>

        <div className="cmp__grid">
          {/* ---------------- settings ---------------- */}
          <aside className="cmp__side">
            <h2 className="cmp__st">Post settings</h2>

            <p className="cmp__l">Publication status</p>
            <div className="cmp__seg">
              {(["draft", "published"] as Status[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={status === s}
                  className={status === s ? "is-on" : ""}
                  onClick={() => setStatus(s)}
                >
                  {s === "draft" ? "Draft" : "Published"}
                </button>
              ))}
            </div>
            <p className="cmp__hint">
              {status === "draft"
                ? "Drafts are visible to editors only. Readers will not see this."
                : "Published posts appear on the blog index to everyone."}
            </p>

            <div className="cmp__read">
              <span>Calculated read time</span>
              <b>{minutes} min read</b>
            </div>

            <label className="cmp__l" htmlFor="cmp-1">Tags, comma separated</label>
            <input
              id="cmp-1"
              className="binput"
              value={tags}
              onChange={(e) => {
                setTags(e.target.value);
                setErr("");
              }}
              placeholder="Cloud, AI &amp; Data, Mobile"
            />
            <p className="cmp__hint">These become the filter chips on the blog index.</p>

            <label className="cmp__l" htmlFor="cmp-2">Cover image URL</label>
            <input
              id="cmp-2"
              className="binput"
              value={cover}
              onChange={(e) => setCover(e.target.value)}
              placeholder="/img/team.jpg or https://…"
            />

            <p className="cmp__l">Or pick a preset</p>
            <div className="cmp__presets">
              {COVER_PRESETS.map((src) => (
                <button
                  key={src}
                  className={`cmp__preset ${cover === src ? "is-on" : ""}`}
                  style={{ backgroundImage: `url(${src})` }}
                  aria-label={`Use ${src}`}
                  onClick={() => setCover(src)}
                />
              ))}
            </div>

            <label className="cmp__l" htmlFor="cmp-3">Image description</label>
            <input
              id="cmp-3"
              className="binput"
              value={coverAlt}
              onChange={(e) => setCoverAlt(e.target.value)}
              placeholder="What the cover image shows, for screen readers and SEO"
            />

            <label className="cmp__l" htmlFor="cmp-4">Date</label>
            <input
              id="cmp-4"
              className="binput"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <p className="cmp__st" style={{ marginTop: 28 }}>
              Author
            </p>

            <label className="cmp__l" htmlFor="cmp-5">Name</label>
            <input
              id="cmp-5"
              className="binput"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Pixorama"
            />

            <label className="cmp__l" htmlFor="cmp-6">Profile photo URL</label>
            <input
              id="cmp-6"
              className="binput"
              value={authorAvatar}
              onChange={(e) => setAuthorAvatar(e.target.value)}
              placeholder="https://…"
            />

            <label className="cmp__l" htmlFor="cmp-7">LinkedIn profile</label>
            <input
              id="cmp-7"
              className="binput"
              value={authorLinkedin}
              onChange={(e) => setAuthorLinkedin(e.target.value)}
              placeholder="https://linkedin.com/in/…"
            />

            <div className="cmp__tips">
              <b>
                <Lines width={15} height={15} /> Formatting
              </b>
              <ul>
                <li>
                  <code>##</code> for section headings, <code>###</code> for sub-topics.
                </li>
                <li>
                  <code>**bold**</code>, <code>*italic*</code>, <code>`code`</code>.
                </li>
                <li>
                  <code>&gt;</code> starts a pull quote. <code>-</code> starts a list.
                </li>
                <li>Blank line between paragraphs. The toolbar writes all of this for you.</li>
              </ul>
            </div>
          </aside>

          {/* ---------------- composer ---------------- */}
          <div className="cmp__main">
            <input
              className="cmp__title"
              aria-label="Post title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErr("");
              }}
              placeholder="Post title, for example: Cloud cost is an architecture problem"
            />
            <input
              className="cmp__sub"
              aria-label="Summary"
              value={subtitle}
              onChange={(e) => {
                setSubtitle(e.target.value);
                setErr("");
              }}
              placeholder="One line of summary. This is what the card shows."
            />

            <div className="cmp__bar">
              <div className="cmp__tools">
                {[
                  ["b", "B"],
                  ["i", "I"],
                  ["code", "‹›"],
                  ["link", "Link"],
                  ["h2", "H2"],
                  ["h3", "H3"],
                  ["quote", "Quote"],
                  ["ul", "List"],
                  ["ol", "1."],
                ].map(([k, label]) => (
                  <button key={k} onClick={() => apply(k)} title={String(label)}>
                    {label}
                  </button>
                ))}
                <button className="cmp__tpl" onClick={() => apply("template")}>
                  Load template
                </button>
              </div>

              <div className="cmp__modes">
                {(["write", "preview", "split"] as Mode[]).map((m) => (
                  <button key={m} type="button" aria-pressed={mode === m} className={mode === m ? "is-on" : ""} onClick={() => setMode(m)}>
                    {m === "write" ? "Write" : m === "preview" ? "Preview" : "Split"}
                  </button>
                ))}
              </div>
            </div>

            <div className={`cmp__panes is-${mode}`}>
              {mode !== "preview" ? (
                <textarea
                  ref={areaRef}
                  className="cmp__area"
                  aria-label="Post body"
                  value={body}
                  spellCheck
                  onChange={(e) => {
                    setBody(e.target.value);
                    setErr("");
                  }}
                  placeholder={"Start writing. Use the toolbar for headings, quotes and lists."}
                />
              ) : null}

              {mode !== "write" ? (
                <div className="cmp__preview prose">
                  {body.trim() ? (
                    <div dangerouslySetInnerHTML={{ __html: preview }} />
                  ) : (
                    <p className="cmp__ph">Nothing to preview yet.</p>
                  )}
                </div>
              ) : null}
            </div>

            {err ? <p className="cmp__err" role="alert">{err}</p> : null}

            <div className="cmp__foot">
              <Link href="/blog" className="btn btn--ghost">
                Cancel
              </Link>
              <button className="btn btn--brand" onClick={publish} disabled={saving}>
                <Check width={16} height={16} />
                {saving
                  ? "Saving…"
                  : slug
                  ? "Save changes"
                  : status === "draft"
                  ? "Save draft"
                  : "Publish article"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
