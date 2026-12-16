# News agent

Every 15 minutes `news_agent.py`:

1. Fetches Google Trends (US, AU, GB), Bing News and Google News for the keywords in `keywords.json`.
2. Drops stories already in MongoDB.
3. Sends the new ones (up to 60) to Groq's `qwen/qwen3.8-27b` (set `GROQ_MODEL` to change it), which scores each 0–10 for relevance and writes a one-line "why it matters".
   Every story scoring 7+ gets its own page at `/news/<slug>` with "Our take" and 2–3 practical steps, written from the headline. For up to 5 of them per run it also reads the article itself and writes "What happened" (2–3 short paragraphs in its own words), with the take and steps rewritten from the article. Only Bing and Trends stories can be read this way, because Google News links lead to a Google page, not the article. The agent respects each site's robots.txt, skips paywalled or cookie-wall pages, and drops any write-up that repeats 10 or more words in a row from the article. Story pages are `noindex` (kept out of Google) and disappear when the story expires.
4. Saves them to the `news` collection in the site's database. Stories expire 7 days after they were published. Only those scoring 6+ appear on `/news`.
5. Calls `/api/revalidate` so `/news` is rebuilt right away.

If the collection is empty or the database is unreachable, `/news` falls back to fetching the feeds live, as it did before the agent.

`keywords.json` is shared with the site: edit it there, then redeploy the site.

## Setup on the VPS

Replace `/var/www/pixorama` with the site's folder, and `www-data` with the user that owns it, here and in `news-agent.service`.

```bash
# 1. Python environment (Python 3.10+)
cd /var/www/pixorama/agent
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

# 2. Secrets: fill in GROQ_API_KEY, MONGODB_URI and REVALIDATE_SECRET
sudo mkdir -p /etc/pixorama
sudo cp news-agent.env.example /etc/pixorama/news-agent.env
sudo nano /etc/pixorama/news-agent.env
sudo chmod 600 /etc/pixorama/news-agent.env

# 3. Try it without writing anything
sudo bash -c 'set -a; . /etc/pixorama/news-agent.env; .venv/bin/python news_agent.py --dry-run'

# 4. Install and start the timer
sudo cp news-agent.service news-agent.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now news-agent.timer
```

Then add the same `REVALIDATE_SECRET` to the site's environment and restart the site.

## Day to day

```bash
systemctl list-timers news-agent.timer        # when it runs next
sudo systemctl start news-agent.service        # run it now
journalctl -u news-agent.service -n 50        # last run's log
python test_news_agent.py                     # offline parser checks
```

On Groq's free tier Qwen allows only 1,000 output tokens a minute, so each run scores up to 20 stories (half kept for ones with photos) in batches of 4, taking about 2 minutes. On a paid tier, raise `MAX_NEW_PER_RUN`, `BATCH` and `MAX_OUTPUT_TOKENS` at the top of `news_agent.py`.

A run exits with an error (and shows as failed in `systemctl status`) when every feed comes back empty or a key is missing. A failed Groq batch is logged and those stories are retried on the next run.
