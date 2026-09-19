import type { Post } from "@/lib/blog";

export const post: Post = {
  slug: "shipping-mobile-on-two-platforms",
  title: "Shipping one mobile product on two platforms without doubling the team",
  subtitle:
    "Where a shared codebase genuinely pays, where it quietly costs you, and how we decide per project rather than per fashion.",
  body: `Every mobile engagement starts with the same question, and it is rarely asked properly: native or cross-platform?

The honest answer is that it depends on what the app has to do. A product leaning on camera, background location or platform-specific hardware will fight a shared codebase for its whole life. A product that is mostly screens over an API will not. Most of the arguing we see between engineering teams skips this step and jumps straight to a framework preference, which is how projects end up rebuilt eighteen months in.

## What we actually weigh

**Team shape.** One codebase needs one team. Two native codebases need people who know Swift and Kotlin properly, not one person doing both badly. A five-person team writing two native apps is really two teams of two and a half, and the smaller half always slips first. If you cannot staff both platforms to a real bar, cross-platform is not a compromise, it is the only honest option.

**Tablet layouts.** This is where most cross-platform work falls down. Stretching a phone layout to fill an iPad is the commonest tell of a rushed build, and users read it instantly, even if they cannot name what is wrong. The fix is not a framework, it is a decision to build a second layout, and that decision costs the same whether you are native or shared.

**Release cadence.** Native gives you day-one support for new OS features. Cross-platform gives you one release to test instead of two. If your roadmap depends on being first to a platform capability the day it ships, that pulls hard toward native. If your roadmap is mostly product features that both platforms will get eventually, the cadence argument mostly disappears.

## Where React Native genuinely breaks down

We have shipped enough cross-platform apps to know the failure modes by heart. Background execution is the biggest one: anything that needs to keep running when the app is backgrounded, such as continuous location tracking, long-running Bluetooth sessions, or audio processing, ends up written twice anyway, once per platform, behind a thin shared interface. At that point you are paying for a bridge you are not using for the feature that matters most.

Animation-heavy interfaces are the second failure mode. A shared framework can get you eighty percent of the way to a native feel, and the last twenty percent, the exact spring curve, the haptic timing, the way a list settles after a fling, is where users notice the difference between an app that feels built for their phone and one that feels ported to it. We have pulled specific screens out into native modules more than once purely to fix a "feels off" complaint that no amount of tuning in the shared layer could resolve.

Third: dependency drift. A cross-platform framework update that lags six months behind the platform SDK is common, and it means a new OS feature is sometimes unavailable to you even when your app targets it, not because your code cannot use it but because your framework has not wrapped it yet. That is a real cost, and teams that pretend it does not exist end up with an unplanned native rewrite of exactly the screen that needed the missing API.

## Native modules: the 20% that matters

The pattern that actually works in practice is not "cross-platform or native," it is cross-platform with native modules for the parts that need it. Camera capture, payments, background location, and anything touching platform-specific hardware get a thin native module per platform, written by someone who actually knows that platform, with a shared TypeScript interface on top. Everything else, which is most of the screens in most apps, stays in the shared layer.

This changes the staffing question in a useful way. You do not need two full native teams, you need one shared-layer team and one or two platform specialists who can be shared across several native modules rather than owning entire apps. That is a much easier team to actually hire and keep.

## What we measure before recommending it

Before we commit a client to an architecture, we run through a short list rather than a gut call:

- How much of the app's core value depends on platform-specific hardware or background execution? If it is more than a screen or two, native modules are not optional, they are the plan.
- Does the design call for genuinely different layouts on phone and tablet, or is tablet an afterthought? If tablet matters, budget for a second layout regardless of framework.
- What is the realistic hiring pool for this client, this timeline, this budget? A shared codebase you can staff beats a native architecture you cannot.
- How fast does the roadmap need day-one platform features? If the answer is "rarely," cross-platform's lag stops being a real cost.

None of these questions have a framework-shaped answer on their own. They shape a decision, and the decision is usually more nuanced than either camp's marketing suggests.

## How it usually lands

> Most products we take on ship as one React Native codebase with native modules where the platform genuinely differs.

Separate layouts for phone and tablet, rather than one scaled to fit. That is not a rule, it is where the trade-offs tend to settle for the kind of product-over-API app that makes up most of our mobile work. The exceptions are real and worth naming rather than arguing away: AR-heavy consumer apps, anything doing continuous sensor fusion, and apps where the brand is inseparable from a bespoke native feel all tend to earn their native cost. Knowing which bucket a project falls into before the first sprint is worth more than any framework debate that follows.`,
  cover: "/img/workspace.jpg",
  coverAlt: "A desk with a laptop showing code, next to a phone and tablet mockup.",
  tags: ["Mobile", "Engineering"],
  author: "Pixorama",
  date: "2026-07-28",
  status: "published",
};
