# Pixorama — Marketing Site

Premium, production-ready marketing site for **Pixorama** — an engineering-led technology firm
(Cloud · AI · Security · Product · Digital Growth). Built as a bespoke, hand-crafted experience
(no UI framework/template), grounded in the 2026 capability statement.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- Bespoke CSS design-token system (`src/app/globals.css`) — 8px spacing scale, brand palette,
  light/dark section rhythm. No Tailwind/Shadcn.
- **Manrope** (display/body) + **JetBrains Mono** (technical labels) via `next/font`
- Zero runtime UI dependencies. Scroll-reveals, count-ups, and the hero constellation are
  hand-written (`src/components/Motion.tsx`, `src/components/HeroCanvas.tsx`).

## Develop

```bash
npm install
npm run dev      # http://localhost:3400
```

## Build & deploy

```bash
npm run build
npm run start    # serves the production build on :3400
```

Deploy anywhere that runs Next.js (Vercel recommended — zero config). The site is fully static
(`○ (Static)`), so it also exports cleanly behind a CDN.

## Structure

```
src/
  app/            layout (fonts + metadata), page (section assembly), globals.css
  components/     Nav, Logo, Icons, Motion (Reveal/InView/CountUp), HeroCanvas
    sections/     Hero, Marquee, Positioning, Capabilities, Work, Methodology,
                  Impact, Industries, Engagement, TechStack, Testimonial, Cta,
                  Contact, Footer
  lib/content.ts  single source of truth for all copy, stats, case studies, stack
public/img/       case-study & culture photography (brand-duotoned via CSS)
```

## Content

All copy, metrics, capabilities, case studies, and contact details live in
[`src/lib/content.ts`](src/lib/content.ts). Edit there — every section reads from it.

The contact form validates client-side and composes a pre-filled email to
`Contact@pixoramagroup.com`. To capture submissions server-side instead, wire the `onSubmit`
handler in `src/components/sections/Contact.tsx` to your endpoint of choice.


## Blog

Routes: `/blog`, `/blog/[slug]`, `/blog/new`, `/blog/edit/[slug]`.

Readers get the index with tag filters, search and sort, plus post pages with
a small markdown renderer (headings, bold, italic, links, quotes, lists, code).

Editors get a full-page composer: settings sidebar (draft or published,
calculated read time, comma-separated tags, cover URL or preset, date), a
formatting toolbar that writes markdown into the selection, and Write, Preview
or Split panes. Drafts are visible to editors only.

Sign in from the blog index. The passphrase is `pixorama`, set in
`src/lib/blog.ts`.

### What this is not

**There is no backend.** The sign-in is a client-side gate and posts are stored
in `localStorage`, so edits exist only in the browser that made them and nothing
is published to a server. It is enough to design and demonstrate the editing
experience. Real publishing needs a database, an API and actual authentication,
at which point `src/lib/blog.ts` is the only file that has to change: swap its
read and write functions for API calls and every screen keeps working.

Post bodies are escaped before rendering, so a post cannot inject markup.

```bash
node verify-blog.mjs
```

Drives a headless browser through read, filter, search, sign in, compose,
preview, publish, edit to draft, and confirms drafts disappear for readers.
