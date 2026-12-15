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

## Homepage

The homepage (`src/app/page.tsx`) is built from `src/components/home/`, with copy in
`src/lib/home.ts` (product panels are in `Products.tsx`). It has its own light-only design:
Archivo, styles scoped under `.hp` in `home.module.css`, smooth scroll and GSAP motion in
`HomeShell.tsx`, and a three.js hero in `pixel-scene.ts`. Other pages keep the shared
`Nav`, `Footer` and theme. The previous homepage sections are still in `components/sections/`.
Its contact form posts to `/api/contact` and falls back to a pre-filled email without SMTP.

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

Sign in from the blog index with the passphrase in the `EDITOR_PASSPHRASE` environment
variable. Posts live in MongoDB (`MONGODB_URI`), and every write is checked against a signed
session cookie (`JWT_SECRET`). See `.env.example`.

Post bodies are escaped before rendering, so a post cannot inject markup.

```bash
node verify-blog.mjs
```

Drives a headless browser through read, filter, search, sign in, compose,
preview, publish, edit to draft, and confirms drafts disappear for readers.
