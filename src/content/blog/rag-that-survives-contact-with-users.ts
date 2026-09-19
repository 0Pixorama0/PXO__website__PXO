import type { Post } from "@/lib/blog";

export const post: Post = {
  slug: "rag-that-survives-contact-with-users",
  title: "Retrieval that survives contact with real users",
  subtitle:
    "Most RAG demos work because the questions are friendly. Here is what breaks first when they are not.",
  body: `A retrieval system that answers your own test questions is not evidence of anything. The interesting behaviour starts when someone asks something the corpus does not contain, phrases a question in a way your test set never anticipated, or asks the same question twice and expects a consistent answer both times.

## The failure nobody instruments

The common failure is not a wrong answer. It is a confident answer assembled from chunks that are individually relevant and collectively misleading. Each retrieved passage is, on its own, a reasonable match for the query. Stitched together by a language model that is rewarded for sounding certain, they produce a paragraph that reads as authoritative and is quietly wrong in a way no single chunk would have been.

You catch this by measuring retrieval separately from generation. If you only score the final answer, you cannot tell whether the model reasoned badly or was handed the wrong context. Teams that skip this split end up "fixing" retrieval bugs by tweaking prompts, which sometimes hides the symptom and never fixes the cause.

## Why chunk size lies to you

Chunking is the decision every RAG pipeline makes early and revisits late, usually after something has gone wrong in production. Small chunks retrieve precisely and lose surrounding context; a paragraph about pricing tiers with the actual numbers cut off at a chunk boundary is worse than useless, it is confidently incomplete. Large chunks preserve context and dilute relevance, burying the one sentence that answers the question inside four paragraphs that do not.

There is no universal right answer here, but there is a wrong process: picking a chunk size once, in week one, and never measuring it against real query patterns again. We re-tune chunk boundaries per content type, not per project. A support article and a legal contract should not be chunked the same way, and a pipeline that chunks everything identically is optimizing for engineering convenience, not retrieval quality.

## Building the held-out set

The single highest-leverage thing a team can do in the first two weeks of a RAG project is write fifty to a hundred realistic questions that a user would actually ask, including the annoying ones: questions phrased with typos, questions that combine two topics, questions where the honest answer is "the documents do not say." That held-out set becomes the yardstick for every retrieval change from that point on.

Crucially, this set has to be scored against retrieval quality independently of the model's final answer. For each question, you know which document or passage should have been retrieved. If it was not in the top results, that is a retrieval bug, full stop, and no amount of prompt engineering downstream fixes it.

## Reranking is not optional past a certain corpus size

Vector search alone gets you a long way on a small, homogenous corpus. Past a few thousand documents, or once the corpus mixes content types, plain nearest-neighbour retrieval starts pulling passages that are semantically adjacent but not actually useful. Adding a reranking pass, a smaller model that re-scores the top candidates against the specific query before they reach the generator, consistently buys more accuracy per engineering hour than any amount of embedding model swapping.

The trap here is treating reranking as a bolt-on you add once and forget. Rerankers need the same held-out evaluation as the retriever, because a reranker tuned against one query distribution can quietly degrade performance on another. We treat the retrieval stack, embedder plus reranker plus chunking strategy, as one system with one shared evaluation harness, not three components each graded in isolation.

## What good looks like in production

A production RAG system that has survived contact with real users has a few characteristics in common:

- It can say "I do not know" and does, when the retrieved context genuinely does not answer the question. A system that never refuses is not more capable, it is unmeasured.
- Retrieval and generation are logged separately, so a bad answer can be traced back to a bad retrieval or a bad generation without guessing.
- The held-out evaluation set grows over time, fed by real production queries that failed, not just the ones the team wrote up front.
- Chunking strategy is documented and revisited per content type, not treated as a one-time setup decision.

## What we instrument from day one

- Chunk density per source. A crawl producing two chunks per page usually means the fetcher saw an empty shell, and that is a data ingestion bug wearing a retrieval costume.
- Retrieval hit rate against a held-out question set, scored before the model sees the context, so retrieval quality never hides behind a well-written generation prompt.
- Refusal rate. A system that never says "I do not know" is not honest, it is unmeasured, and a rising or falling refusal rate over time tells you whether the corpus or the query mix is drifting.

## The eval loop we run every sprint

None of this is a one-time setup. Every sprint, we pull a sample of real queries from production, hand-label the ones the system got wrong, and fold the genuinely hard cases into the held-out set. Retrieval quality is not a number you hit once at launch, it is a number that degrades quietly as the corpus grows and the query mix shifts, unless something is actively watching it. The teams that get burned are the ones who built a great demo, called retrieval done, and stopped measuring the day it shipped.`,
  cover: "/img/code.jpg",
  coverAlt: "Close-up of source code on a monitor in a dimly lit workspace.",
  tags: ["AI & Data", "Engineering"],
  author: "Pixorama",
  date: "2026-07-14",
  status: "published",
};
