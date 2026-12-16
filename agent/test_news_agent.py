"""Offline checks for the feed parsers and keyword rules: python test_news_agent.py"""

import news_agent as na

# Fixed keywords, so these checks don't depend on what keywords.json lists today.
na.KEYWORDS = ["AI agents", "LLM", "zero trust", "SEO"]
na.KEYWORD_RES = [(k, na.keyword_re(k)) for k in na.KEYWORDS]

GOOGLE = b"""<rss><channel><item>
<title>AI agents reach the bank - Reuters</title><link>https://news.google.com/a</link>
<pubDate>Mon, 26 Oct 2026 09:30:00 GMT</pubDate><source url="https://reuters.com">Reuters</source>
</item><item>
<title>Weather today - Local</title><link>https://news.google.com/b</link>
<pubDate>Mon, 26 Oct 2026 09:30:00 GMT</pubDate><source url="https://x">Local</source>
</item></channel></rss>"""

BING = b"""<rss xmlns:News="https://www.bing.com/news/search?q=x"><channel><item>
<title>Zero trust goes mainstream</title>
<link>http://www.bing.com/news/apiclick.aspx?ref=FexRss&amp;url=https%3a%2f%2fexample.com%2fzt&amp;c=1</link>
<description>Firms adopt zero trust.</description><pubDate>Mon, 26 Oct 2026 07:00:00 GMT</pubDate>
<News:Source>Mint on MSN</News:Source><News:Image>http://www.bing.com/th?id=X&amp;pid=News</News:Image>
</item></channel></rss>"""

TRENDS = b"""<rss xmlns:ht="https://trends.google.com/trending/rss"><channel><item>
<title>seo min-kyu</title><pubDate>Mon, 26 Oct 2026 07:00:00 -0700</pubDate>
<ht:news_item><ht:news_item_title>Seo wins bronze</ht:news_item_title>
<ht:news_item_url>https://k.com/1</ht:news_item_url><ht:news_item_source>Herald</ht:news_item_source></ht:news_item>
</item><item>
<title>openai</title><pubDate>Mon, 26 Oct 2026 07:00:00 -0700</pubDate>
<ht:news_item><ht:news_item_title>New LLM tops benchmarks</ht:news_item_title>
<ht:news_item_url>https://t.com/2</ht:news_item_url><ht:news_item_source>Tech</ht:news_item_source>
<ht:news_item_picture>https://img/2.jpg</ht:news_item_picture></ht:news_item>
</item></channel></rss>"""

# Acronyms match case-sensitively; phrases don't.
assert na.match_keyword("Seo Min-kyu wins") is None
assert na.match_keyword("Top SEO agencies") == "SEO"
assert na.match_keyword("AI Agents everywhere") == "AI agents"
assert na.match_keyword("Mai agents everywhere") is None  # "AI" must be a word, in capitals

# All words, any order, plurals and suffixes allowed.
core = na.keyword_re("Google core update")
assert core.search("Google's March core updates are rolling out")
assert not core.search("Google ships an update")
assert na.keyword_re("No-code tools").search("The best no-code tool for founders")

g = na.parse_google(GOOGLE, "AI agents")
assert [i["title"] for i in g] == ["AI agents reach the bank"], g
assert g[0]["source"] == "Reuters" and g[0]["date"].hour == 9

b = na.parse_bing(BING, "zero trust")
assert b[0]["url"] == "https://example.com/zt", b
assert b[0]["source"] == "Mint"
assert b[0]["image"] == "https://www.bing.com/th?id=X&pid=News&w=800"

t = na.parse_trends(TRENDS)
assert [(i["title"], i["keyword"], i["trending"]) for i in t] == [("New LLM tops benchmarks", "LLM", "openai")], t

assert na.story_key("AI Agents: Reach the Bank!") == na.story_key("ai agents reach the bank")
assert na.items_of(b"<not xml") == []

# score(): the model's reply is untrusted. Bad ids, missing scores and unknown
# topics are dropped or ignored; scores are clamped to 0-10.
na.groq = lambda messages: {"items": [
    {"id": 0, "score": 14, "topic": "LLM", "why": " Matters. ", "take": " Big deal. ",
     "consider": ["Act now.", 5, " ", "Plan.", "Review.", "Extra."]},
    {"id": 1, "score": 3, "topic": "made-up topic", "take": "Ignored below the page score."},
    {"id": 7, "score": 9},
    {"id": "0", "score": 9},
    {"id": 1, "score": "high"},
]}
s = na.score([dict(g[0]), dict(b[0])])
assert [(i["title"], i["score"], i["keyword"], i.get("why")) for i in s] == [
    ("AI agents reach the bank", 10, "LLM", "Matters."),
    ("Zero trust goes mainstream", 3, "zero trust", None),
], s
# Headline-based page content, only for stories at or above the page score.
assert s[0]["take"] == "Big deal." and s[0]["consider"] == ["Act now.", "Plan.", "Review."], s[0]
assert "take" not in s[1] and "consider" not in s[1]

# Article extraction: <p> text only, skipping scripts and short bits like bylines.
p = na._Paragraphs()
p.feed("<p>By Staff</p><script><p>" + "x " * 30 + "</p></script>"
       "<article><p>" + "The bank said on Monday it would block AI agents. " * 3 + "</p></article>")
assert len(p.out) == 1 and p.out[0].startswith("The bank said"), p.out

# Copy check: 10 words in a row from the article is a copy; a paraphrase isn't.
src = "The company announced on Tuesday that it will restrict third-party AI agents from all of its banking channels."
assert na.copies("Reports say it will restrict third-party AI agents from all of its banking channels soon.", src)
assert not na.copies("The bank is shutting outside AI agents out of its online banking.", src)

# write_up(): needs 2+ brief paragraphs and a take, rejects copies, trims points.
ARTICLE = "Acme said on Monday that it has launched a new platform for securing AI agents in large companies. " * 20
na.article_text = lambda url: ARTICLE
reply = {"brief": ["Acme released a security product for AI agents.", "It targets big firms.", "Third.", "Fourth."],
         "take": "Agent security is now a buying decision.", "consider": ["Audit agents.", 3, "Set owners."]}
na.groq = lambda messages: reply
story = {"url": "https://acme.test/a", "title": "Acme launches", "source": "Acme News"}
assert na.write_up(story) and len(story["brief"]) == 3 and story["consider"] == ["Audit agents.", "Set owners."], story
reply = {"brief": ["Only one paragraph."], "take": "x"}
assert not na.write_up(dict(story, brief=None))
reply = {"brief": ["Acme said on Monday that it has launched a new platform for securing AI agents.", "Two."], "take": "x"}
assert not na.write_up({"url": "u", "title": "t", "source": "s"})
na.article_text = lambda url: ""
assert not na.write_up({"url": "u", "title": "t", "source": "s"})

# Slugs are URL-safe, readable, and unique per story.
slug = na.slugify("AI Agents: Reach the Bank!", "aiagentsreachthebank")
assert slug.startswith("ai-agents-reach-the-bank-") and len(slug) == len("ai-agents-reach-the-bank-") + 6, slug
assert na.slugify("Same", "a") != na.slugify("Same", "b")

# pick(): half the run's slots go to stories with photos even when they're older.
from datetime import datetime, timezone
old_pic = {"date": datetime(2026, 1, 1, tzinfo=timezone.utc), "image": "x", "keyword": "k0"}
new_text = [{"date": datetime(2026, 2, d, tzinfo=timezone.utc), "keyword": f"k{d % 6}"} for d in range(1, 28)]
picked = na.pick(new_text + [old_pic])
assert old_pic in picked and len(picked) == na.MAX_NEW_PER_RUN, len(picked)

# ...and no keyword gets more than PER_KEYWORD of a run's slots.
busy = [{"date": datetime(2026, 2, d, tzinfo=timezone.utc), "keyword": "busy"} for d in range(1, 28)]
quiet = {"date": datetime(2026, 1, 1, tzinfo=timezone.utc), "keyword": "quiet"}
picked = na.pick(busy + [quiet])
assert quiet in picked and sum(i["keyword"] == "busy" for i in picked) == na.PER_KEYWORD

print("ok")
