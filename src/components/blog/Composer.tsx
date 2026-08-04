"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Lines } from "../Icons";
import {
  COVER_PRESETS,
  type Post,
  type Status,
  getPost,
  isEditor,
  readingTime,
  renderMarkdown,
  savePost,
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
  const [tags, setTags] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<Status>("published");
  const [mode, setMode] = useState<Mode>("write");
  const [err, setErr] = useState("");

  useEffect(() => {
    const ok = isEditor();
    setAllowed(ok);
    if (ok && slug) {
      const p = getPost(slug);
      if (p) {
        setTitle(p.title);
        setSubtitle(p.subtitle);
        setBody(p.body);
        setCover(p.cover);
        setTags(p.tags.join(", "));
        setDate(p.date);
        setStatus(p.status);
      }
    }
    setReady(true);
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

  function publish() {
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
      tags: list,
      author: "Pixorama",
      date,
      status,
    };
    savePost(post, slug);
    router.push("/blog");
  }

  if (!ready) return <section className="cmp"><div className="wrap" /></section>;

  if (!allowed) {
    return (
      <section className="cmp">
        <div className="wrap">
          <div className="cmp__denied">
            <b>You are not signed in as an editor.</b>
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

            <p className="cmp__l">Tags, comma separated</p>
            <input
              className="binput"
              value={tags}
              onChange={(e) => {
                setTags(e.target.value);
                setErr("");
              }}
              placeholder="Cloud, AI &amp; Data, Mobile"
            />
            <p className="cmp__hint">These become the filter chips on the blog index.</p>

            <p className="cmp__l">Cover image URL</p>
            <input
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

            <p className="cmp__l">Date</p>
            <input
              className="binput"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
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
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErr("");
              }}
              placeholder="Post title, for example: Cloud cost is an architecture problem"
            />
            <input
              className="cmp__sub"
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
                  <button key={m} className={mode === m ? "is-on" : ""} onClick={() => setMode(m)}>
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

            {err ? <p className="cmp__err">{err}</p> : null}

            <div className="cmp__foot">
              <Link href="/blog" className="btn btn--ghost">
                Cancel
              </Link>
              <button className="btn btn--brand" onClick={publish}>
                <Check width={16} height={16} />
                {slug ? "Save changes" : status === "draft" ? "Save draft" : "Publish article"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
