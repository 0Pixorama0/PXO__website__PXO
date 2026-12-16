"""News agent for the /news page.

Google Trends + Google News + Bing News -> Groq (Qwen) scores each new
story and writes a "why it matters" line -> for the strongest stories it
reads the article and writes a short brief, our take and next steps (their
/news/<slug> page) -> MongoDB `news` collection (the same database the blog
uses) -> asks the site to rebuild /news.

Runs every 15 minutes from news-agent.timer. `--dry-run` fetches and scores
(when GROQ_API_KEY is set) but writes nothing. Setup: README.md.
"""

import argparse
import hashlib
import json
import logging
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

HERE = Path(__file__).parent
KEYWORDS: list[str] = json.loads((HERE / "keywords.json").read_text(encoding="utf-8"))
TREND_GEOS = ["US", "AU", "GB"]
MODEL = os.environ.get("GROQ_MODEL", "qwen/qwen3.8-27b")
MIN_SCORE = 6  # stories below this are stored (so they aren't re-scored) but not shown
# Stories at or above this get a /news/<slug> page: built from the article when
# it can be read (Bing, Trends), otherwise from the headline (Google News).
PAGE_SCORE = 7
KEEP_DAYS = 7  # Mongo TTL on the story date
# ponytail: sized for Groq's free tier, where Qwen allows only 1,000 output
# tokens a minute (about one request a minute). On a paid tier raise these.
MAX_NEW_PER_RUN = 20  # newest first; older backlog is dropped, not queued
PER_KEYWORD = 5  # per run, so one busy topic can't take every slot
BATCH = 4
WRITEUPS_PER_RUN = 5  # articles read and written up per run, highest scores first
MAX_OUTPUT_TOKENS = 900
ARTICLE_WORDS = 1200  # article text sent to the model, enough for a brief
UA = "Mozilla/5.0 (compatible; PixoramaNewsAgent/1.0)"
BOT = "PixoramaNewsAgent"  # the name robots.txt rules are checked against

log = logging.getLogger("news-agent")


# ---------- keyword matching (same rules as src/lib/news.ts' fallback) ----------

def keyword_re(k: str) -> re.Pattern:
    """Every word of the keyword, in any order, as the start of a word, so
    "Google core update" also matches "Google's March core updates". Plural
    "s" is dropped so "tools" matches "tool". All-caps words are acronyms and
    match case-sensitively, so "SEO" doesn't hit the surname Seo."""
    parts = []
    for w in k.split():
        stem = w[:-1] if len(w) > 3 and w.endswith("s") and not w.isupper() else w
        pat = rf"\b{re.escape(stem)}"
        parts.append(f"(?=.*{pat})" if w.isupper() else f"(?=.*(?i:{pat}))")
    return re.compile("".join(parts), re.S)


KEYWORD_RES = [(k, keyword_re(k)) for k in KEYWORDS]


def match_keyword(text: str) -> str | None:
    return next((k for k, r in KEYWORD_RES if r.search(text)), None)


def story_key(title: str) -> str:
    # Same story from different feeds collapses to one document.
    
    return re.sub(r"[^a-z0-9]", "", title.lower())


def slugify(title: str, key: str) -> str:
    # Readable URL plus a short hash, so two similar headlines never share a page.
    base = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:70].rstrip("-")
    return f"{base}-{hashlib.sha1(key.encode()).hexdigest()[:6]}"


# ---------- feeds ----------

def get(url: str) -> bytes:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.read(3_000_000)  # an article page or feed is far smaller
    except Exception as e:  # one dead feed must not stop the run
        log.warning("fetch failed %s: %s", url, e)
        return b""


def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]  # drop the XML namespace


def text(el: ET.Element, name: str) -> str:
    for c in el:
        if local(c.tag) == name:
            return (c.text or "").strip()
    return ""


def items_of(xml: bytes) -> list[ET.Element]:
    if not xml:
        return []
    try:
        return [el for el in ET.fromstring(xml).iter() if local(el.tag) == "item"]
    except ET.ParseError as e:
        log.warning("bad XML: %s", e)
        return []


def to_date(s: str) -> datetime:
    try:
        return parsedate_to_datetime(s).astimezone(timezone.utc)
    except (TypeError, ValueError):
        return datetime.now(timezone.utc)


def parse_trends(xml: bytes) -> list[dict]:
    out = []
    for it in items_of(xml):
        trend, date = text(it, "title"), to_date(text(it, "pubDate"))
        for n in (c for c in it if local(c.tag) == "news_item"):
            title = text(n, "news_item_title")
            keyword = match_keyword(f"{trend} {title}")
            if keyword and title:
                out.append({
                    "title": title,
                    "url": text(n, "news_item_url"),
                    "source": text(n, "news_item_source"),
                    "date": date,
                    "image": text(n, "news_item_picture") or None,
                    "keyword": keyword,
                    "trending": trend,
                })
    return out


def parse_google(xml: bytes, keyword: str) -> list[dict]:
    """Google News: minutes fresh, no summary or image; titles end in " - Source"."""
    r = dict(KEYWORD_RES)[keyword]
    out = []
    for it in items_of(xml):
        source, title = text(it, "source"), text(it, "title")
        if source and title.endswith(f" - {source}"):
            title = title[: -len(source) - 3]
        if r.search(title):
            out.append({"title": title, "url": text(it, "link"), "source": source,
                        "date": to_date(text(it, "pubDate")), "keyword": keyword})
    return out


def parse_bing(xml: bytes, keyword: str) -> list[dict]:
    """Bing News: hours behind Google, but has a summary and a thumbnail.
    Links are click-trackers wrapping the article in ?url=."""
    r = dict(KEYWORD_RES)[keyword]
    out = []
    for it in items_of(xml):
        title, summary = text(it, "title"), text(it, "description")
        if not r.search(f"{title} {summary}"):
            continue
        link, thumb = text(it, "link"), text(it, "Image")
        out.append({
            "title": title,
            "url": urllib.parse.parse_qs(urllib.parse.urlparse(link).query).get("url", [link])[0],
            "source": re.sub(r" on MSN$", "", text(it, "Source")),
            "date": to_date(text(it, "pubDate")),
            "summary": summary or None,
            # Width only: asking Bing for a height pads the image with white rows.
            "image": f"{thumb.replace('http:', 'https:', 1)}&w=800" if thumb else None,
            "keyword": keyword,
        })
    return out


def gather() -> list[dict]:
    q = urllib.parse.quote
    feeds = [parse_trends(get(f"https://trends.google.com/trending/rss?geo={g}")) for g in TREND_GEOS]
    feeds += [parse_bing(get(
        "https://www.bing.com/news/search?format=rss&setmkt=en-US&setlang=en-US"
        f"&qft=sortbydate%3d%221%22&q={q(k)}"), k) for k in KEYWORDS]
    feeds += [parse_google(get(
        f"https://news.google.com/rss/search?q={q(k + ' when:1d')}"
        "&hl=en-US&gl=US&ceid=US:en"), k) for k in KEYWORDS]

    # Order matters: trending copies win, then Bing's (it has a picture).
    cutoff = datetime.now(timezone.utc) - timedelta(days=KEEP_DAYS)
    seen: dict[str, dict] = {}
    for item in (i for feed in feeds for i in feed):
        key = story_key(item["title"])
        if key and item["url"] and item["date"] > cutoff and key not in seen:
            seen[key] = {"_id": key, "slug": slugify(item["title"], key), **item}
    return list(seen.values())


# ---------- Groq ----------

SYSTEM = """You choose news for the website of Pixorama, an agency that builds websites, apps and AI products for businesses and runs their SEO and digital marketing.

You get a JSON list of stories, each with an id, the topic it matched, a title and maybe a snippet. Reply with a JSON object:
{"items": [{"id": <id>, "score": <integer 0-10>, "topic": <topic>, "why": <sentence>, "take": <text>, "consider": [<step>, ...]}]}
with exactly one entry per story. Include "take" and "consider" only for stories you score PAGE_SCORE or higher.

score: how useful the story is to business owners and marketers who buy web, app, AI, SEO or digital marketing work. 0 = unrelated (sport, celebrities, stock tips, a person whose name only looks like a topic). 10 = essential reading.
topic: the best fit from this list, copied exactly: TOPICS
why: one sentence of at most 25 words giving the takeaway for a business that is planning web, app, AI, SEO or digital marketing work, e.g. a risk to plan for, an opportunity, or a shift to watch. Do not restate the headline. Use only facts in the title and snippet. Never add numbers, names or claims that are not there.
take: 2 or 3 sentences, at most 70 words, on what this means for such businesses: the risk, opportunity or change it points to. Same rule: no facts beyond the title and snippet.
consider: 2 or 3 practical steps a business could take in response, each at most 15 words, written as instructions (e.g. "Review which tools your staff let AI agents log into.").

Return an entry for every id, including ones you score 0."""

WRITEUP = """You write short news briefs for the website of Pixorama, an agency that builds websites, apps and AI products for businesses and runs their SEO and digital marketing.

You get a news article: its title, source and text. Reply with a JSON object:
{"brief": [<paragraph>, ...], "take": <text>, "consider": [<step>, ...]}

brief: 2 or 3 short paragraphs, at most 120 words in total, explaining what happened: who did what, when, and the key details a business reader needs. Write entirely in your own words. Do not copy sentences or distinctive phrases, and do not quote anyone. Use only facts stated in the article; never add numbers, names or claims that are not there.
take: 2 or 3 sentences, at most 70 words, on what this means for businesses planning web, app, AI, SEO or digital marketing work: the risk, opportunity or change it points to. Do not mention Pixorama.
consider: 2 or 3 practical steps such a business could take in response, each at most 15 words, written as instructions (e.g. "Review which tools your staff let AI agents log into.").

If the text is not a news article (a paywall, cookie notice, error page or unrelated content), reply {"brief": []}."""


def groq(messages: list[dict]) -> dict:
    params = {
        "model": MODEL,
        "messages": messages,
        "temperature": 0,
        "response_format": {"type": "json_object"},
        "max_completion_tokens": MAX_OUTPUT_TOKENS,
    }
    # Reasoning models think before answering; unchecked, the thinking eats
    # the token budget and the JSON never gets written.
    if MODEL.startswith("openai/gpt-oss"):
        params["reasoning_effort"] = "low"
    elif MODEL.startswith("qwen/"):
        params["reasoning_effort"] = "none"
    body = json.dumps(params).encode()
    for attempt in range(4):
        req = urllib.request.Request(
            "https://api.groq.com/openai/v1/chat/completions",
            data=body,
            headers={"Authorization": f"Bearer {os.environ['GROQ_API_KEY']}",
                     "Content-Type": "application/json", "User-Agent": UA},
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(json.loads(r.read())["choices"][0]["message"]["content"])
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:
                # Free-tier limit. Groq's retry-after can be under a second, but
                # the limit is per minute, so wait long enough for room to free up.
                time.sleep(min(max(float(e.headers.get("retry-after") or 0), 10), 60))
                continue
            raise RuntimeError(f"HTTP {e.code}: {e.read()[:300].decode(errors='replace')}") from e
    raise RuntimeError("unreachable")


def score(items: list[dict]) -> list[dict]:
    system = SYSTEM.replace("TOPICS", ", ".join(KEYWORDS)).replace("PAGE_SCORE", str(PAGE_SCORE))
    scored = []
    for start in range(0, len(items), BATCH):
        batch = items[start:start + BATCH]
        payload = [{"id": i, "topic": it["keyword"], "title": it["title"],
                    "snippet": (it.get("summary") or "")[:300]} for i, it in enumerate(batch)]
        try:
            reply = groq([{"role": "system", "content": system},
                          {"role": "user", "content": json.dumps(payload)}])
        except Exception as e:  # skip the batch; its stories are retried next run
            log.error("Groq batch failed: %s", e)
            continue
        for r in reply.get("items", []):
            # The model's output is untrusted: keep only well-formed answers.
            i = r.get("id")
            if not isinstance(i, int) or not 0 <= i < len(batch) or not isinstance(r.get("score"), (int, float)):
                continue
            it = dict(batch[i])
            it["score"] = max(0, min(10, int(r["score"])))
            if r.get("topic") in KEYWORDS:
                it["keyword"] = r["topic"]
            if isinstance(r.get("why"), str) and r["why"].strip():
                it["why"] = r["why"].strip()[:300]
            if it["score"] >= PAGE_SCORE:
                # Headline-based page content; write_up() replaces it with
                # article-based content when the article can be read.
                take, points = parse_take(r)
                if take:
                    it["take"] = take
                if points:
                    it["consider"] = points
            scored.append(it)
    return scored


def parse_take(r: dict) -> tuple[str, list[str]]:
    """The model's take and steps, trimmed; untrusted, so malformed parts drop out."""
    take = r["take"].strip()[:700] if isinstance(r.get("take"), str) else ""
    points = r.get("consider") if isinstance(r.get("consider"), list) else []
    return take, [p.strip()[:160] for p in points if isinstance(p, str) and p.strip()][:3]


# ---------- articles (for /news/<slug> pages) ----------

class _Paragraphs(HTMLParser):
    """Text of each <p> outside scripts and styles."""
    # ponytail: crude extraction; news pages keep the story in <p> tags and the
    # model ignores leftovers. Swap in trafilatura if briefs come out thin.

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out: list[str] = []
        self._buf: list[str] = []
        self._in_p = False
        self._skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "noscript"):
            self._skip += 1
        elif tag == "p":
            self._in_p, self._buf = True, []

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript"):
            self._skip = max(0, self._skip - 1)
        elif tag == "p" and self._in_p:
            self._in_p = False
            text = " ".join("".join(self._buf).split())
            if len(text.split()) >= 20:  # drops bylines, captions, buttons
                self.out.append(text)

    def handle_data(self, data):
        if self._in_p and not self._skip:
            self._buf.append(data)


_robots: dict[str, urllib.robotparser.RobotFileParser] = {}


def allowed(url: str) -> bool:
    """The publisher's robots.txt lets automated readers fetch this page."""
    p = urllib.parse.urlparse(url)
    base = f"{p.scheme}://{p.netloc}"
    if base not in _robots:
        rp = urllib.robotparser.RobotFileParser()
        rp.parse(get(f"{base}/robots.txt").decode("utf-8", "replace").splitlines())
        _robots[base] = rp  # no robots.txt (or unreachable) means allowed, as for any crawler
    return _robots[base].can_fetch(BOT, url)


def article_text(url: str) -> str:
    """The article's paragraphs, or "" when we may not or cannot read it."""
    if not allowed(url):
        log.info("robots.txt says no: %s", url)
        return ""
    parser = _Paragraphs()
    parser.feed(get(url).decode("utf-8", "replace"))
    words = " ".join(parser.out).split()
    return " ".join(words[:ARTICLE_WORDS]) if len(words) >= 150 else ""  # paywalls come out short


def copies(text: str, source: str, n: int = 10) -> bool:
    """True if `text` repeats any n consecutive words of `source`."""
    def words(s: str) -> list[str]:
        return re.findall(r"[a-z0-9']+", s.lower())
    src, out = words(source), words(text)
    grams = {" ".join(src[i:i + n]) for i in range(len(src) - n + 1)}
    return any(" ".join(out[i:i + n]) in grams for i in range(len(out) - n + 1))


def write_up(it: dict) -> bool:
    """Read the story's article and add brief, take and consider. False when
    the article can't be read or the reply isn't usable; the story then keeps
    its headline-based take from scoring."""
    text = article_text(it["url"])
    if not text:
        return False
    try:
        r = groq([{"role": "system", "content": WRITEUP},
                  {"role": "user", "content": json.dumps(
                      {"title": it["title"], "source": it["source"], "text": text})}])
    except Exception as e:
        log.error("write-up failed for %s: %s", it["url"], e)
        return False
    # The model's output is untrusted: keep only well-formed answers.
    brief = r.get("brief") if isinstance(r.get("brief"), list) else []
    brief = [p.strip()[:900] for p in brief if isinstance(p, str) and p.strip()][:3]
    take, points = parse_take(r)
    if len(brief) < 2 or not take:
        return False
    if copies(" ".join([*brief, take]), text):
        log.warning("write-up repeated the article word for word, dropped: %s", it["url"])
        return False
    it["brief"], it["take"] = brief, take
    if points:
        it["consider"] = points
    return True


# ---------- site ----------

def revalidate() -> None:
    url, secret = os.environ.get("SITE_URL"), os.environ.get("REVALIDATE_SECRET")
    if not url or not secret:
        log.info("SITE_URL/REVALIDATE_SECRET unset: /news picks up new stories within 15 min")
        return
    req = urllib.request.Request(f"{url.rstrip('/')}/api/revalidate", data=b"", method="POST",
                                 headers={"x-revalidate-secret": secret, "User-Agent": UA})
    try:
        urllib.request.urlopen(req, timeout=20).close()
        log.info("asked the site to rebuild /news")
    except Exception as e:
        log.warning("revalidate failed (page still refreshes within 15 min): %s", e)


def pick(items: list[dict]) -> list[dict]:
    """This run's stories: newest first, at most PER_KEYWORD per keyword so a
    busy topic can't crowd out the rest (its extras wait for later runs), and
    with slots kept for ones that have a photo. Bing (the only source with
    photos) runs hours behind Google, so on newest-only its stories would never
    be picked and /news would lose its lead images."""
    counts: dict[str, int] = {}
    capped = []
    for i in sorted(items, key=lambda i: i["date"], reverse=True):
        if counts.get(i["keyword"], 0) < PER_KEYWORD:
            counts[i["keyword"]] = counts.get(i["keyword"], 0) + 1
            capped.append(i)
    items = capped
    pics = [i for i in items if i.get("image")][: MAX_NEW_PER_RUN // 2]
    rest = [i for i in items if not i.get("image")][: MAX_NEW_PER_RUN - len(pics)]
    return pics + rest


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true", help="fetch and score, write nothing")
    args = ap.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

    items = gather()
    log.info("fetched %d stories", len(items))
    if not items:
        log.error("every feed came back empty: check the logs above")
        return 1

    col = None
    if os.environ.get("MONGODB_URI"):
        from pymongo import MongoClient  # imported here so --dry-run works without it
        # No database in the URI means "test", matching the site's client.db().
        col = MongoClient(os.environ["MONGODB_URI"]).get_default_database("test")["news"]
        known = {d["_id"] for d in col.find({"_id": {"$in": [i["_id"] for i in items]}}, {"_id": 1})}
        items = [i for i in items if i["_id"] not in known]
    elif not args.dry_run:
        log.error("MONGODB_URI is not set")
        return 1

    items = pick(items)
    log.info("%d new to score", len(items))
    if not items:
        return 0

    if not os.environ.get("GROQ_API_KEY"):
        if not args.dry_run:
            log.error("GROQ_API_KEY is not set")
            return 1
        log.info("no GROQ_API_KEY: showing unscored stories")
        for it in items[:10]:
            print(f"- [{it['keyword']}] {it['title']} ({it['source']})")
        return 0

    scored = score(items)
    kept = [i for i in scored if i["score"] >= MIN_SCORE]
    log.info("scored %d, %d relevant", len(scored), len(kept))

    # Google News links are Google redirect pages, not the article, so only
    # Bing and Trends stories can be read and written up.
    readable = [i for i in kept if i["score"] >= PAGE_SCORE and "news.google.com" not in i["url"]]
    readable.sort(key=lambda i: -i["score"])
    pages = sum(write_up(i) for i in readable[:WRITEUPS_PER_RUN])
    log.info("wrote %d story pages", pages)

    if args.dry_run:
        for it in sorted(kept, key=lambda i: -i["score"]):
            print(f"- {it['score']}/10 [{it['keyword']}] {it['title']}\n    {it.get('why', '')}")
            if it.get("brief"):
                print(f"    /news/{it['slug']}")
                for para in it["brief"]:
                    print(f"    | {para}")
                print(f"    take: {it['take']}")
                for p in it.get("consider", []):
                    print(f"      * {p}")
        return 0

    from pymongo import ASCENDING, UpdateOne
    col.create_index([("date", ASCENDING)], expireAfterSeconds=KEEP_DAYS * 86400)
    col.create_index([("score", ASCENDING), ("date", ASCENDING)])
    col.create_index("slug", sparse=True)
    if scored:
        # $setOnInsert: a story is scored once and never overwritten by a later run.
        col.bulk_write([UpdateOne({"_id": it["_id"]},
                                  {"$setOnInsert": {k: v for k, v in it.items() if v is not None and k != "_id"}},
                                  upsert=True) for it in scored], ordered=False)
    if kept:
        revalidate()
    return 0


if __name__ == "__main__":
    sys.exit(main())
