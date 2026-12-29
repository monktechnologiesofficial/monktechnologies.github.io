---
title: "What Is Hybrid Search in RAG? BM25 + Vector + Reranking"
slug: "2026-12-29-what-is-hybrid-search-in-rag"
description: "What is hybrid search in RAG? BM25 plus vector retrieval, RRF fusion, and reranking for US/Canada builders. Contact us for pricing."
date: "2026-12-29"
tags: ["Hybrid Search", "RAG", "BM25", "Reranking", "LangChain"]
author: "Showmik Bose"
---

**What is hybrid search in RAG?** It is a retrieval step that runs **keyword search and vector search on the same question**, then fuses the two ranked lists so the generator sees chunks that match both exact tokens and meaning. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “hybrid search,” BM25, or RRF next to RAG, this is that pattern. United States and Canada learners only (USD/CAD, Eastern time). [Contact us for pricing](/contact).

Related: [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) (retrieval as a tool), [vector databases](/blog/2026-11-01-what-is-vector-database-why-use-it), [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use). This post is **how you rank the chunks**. Monk is **online only** — no US or Canadian campus.

## What Is Hybrid Search in RAG

[LangChain’s retrieval guide](https://docs.langchain.com/oss/python/langchain/retrieval-optimization) states the failure hybrid search is for: **semantic (dense) search matches meaning but can miss exact product codes, identifiers, names, and rare keywords**. Keyword (sparse) search matches those terms. Hybrid search **runs both and combines the rankings**.

[Pinecone](https://docs.pinecone.io/guides/search/hybrid-search) draws the same line: BM25 and sparse vectors catch product codes, error strings, and names; dense vectors catch a paraphrase. Each method misses what the others catch. [IBM](https://www.ibm.com/think/topics/rag-techniques) lists hybrid retrieval — dense plus sparse, keyword-based search — as a technique inside RAG, not as a separate product.

A Maryland claims desk makes it concrete: vector-only finds “flood” and “homeowners excess” for “What’s the water-damage deductible?”; keyword-only finds `POL-4412` and misses paraphrases that never write the ID; hybrid fuses both so the ID *and* the water-damage section can land in the top *k*. After retrieval you still [evaluate](/blog/2026-12-16-what-is-llm-evaluation) the answer and [curate the window](/blog/2026-12-25-what-is-context-engineering).

## Hybrid Search vs Vector Search

**Hybrid search vs vector search** (and **vs semantic search**) is the comparison Google Suggest returns. They are not three names for cosine similarity.

| Retriever | What it matches | Typical miss |
| --- | --- | --- |
| **Keyword / BM25** | Tokens, rare IDs, error codes | Paraphrases that share no words |
| **Vector / semantic** | Meaning in embedding space | Exact SKUs, acronyms, statute numbers |
| **Hybrid** | Union of both lists, then fusion | Whatever both retrievers ranked poorly |

“Semantic search” here is dense retrieval — nearest neighbors in a [vector database](/blog/2026-11-01-what-is-vector-database-why-use-it). Hybrid **is** semantic plus lexical, fused.

Do not ship hybrid because a blog said so. LangChain’s same guide tells you to **measure every change against a fixed dataset**. Paraphrases with no IDs can make BM25 add noise; SKUs, claim numbers, and statute citations are where lexical search earns its slot.

## What Is BM25 (Sparse vs Dense Retrieval)

**What is BM25?** In Elasticsearch, [BM25 is the default similarity](https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html): a TF/IDF-style ranker with term-frequency saturation (`k1`, default **1.2**) and document-length normalization (`b`, default **0.75**). It scores how often query terms appear, how rare they are, and how long the passage is. It does not read “vacation” as “PTO.”

**Sparse vs dense retrieval** is the same split: sparse is a bag of terms (most weights zero, good at exact tokens); dense is a fixed-length embedding (good at paraphrases).

Stores differ in how they expose that pair. [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) fuses vector search with BM25F (`alpha` **1** = vector, **0** = keyword). [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) prefetches BM25 and dense, then fuses. [OpenSearch](https://docs.opensearch.org/docs/latest/query-dsl/compound/hybrid/) combines match plus k-NN through a pipeline or `fusion`. You still need a full-text field *and* a vector field.

## Reciprocal Rank Fusion

**Reciprocal rank fusion (RRF)** merges those lists without pretending BM25 scores and cosine live on one scale. [Pinecone](https://docs.pinecone.io/guides/search/hybrid-search) is explicit: RRF is a *fusion method*, not a synonym for hybrid search. Filter-then-rank is also hybrid.

[Elasticsearch](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion) writes `1.0 / (k + rank)` per list, summed, with rank **starting at 1**. `rank_constant` defaults to **60**, the constant [Cormack, Clarke, and Büttcher (SIGIR 2009)](https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf) fixed in a pilot. Nearby values were similar; 60 is not a claim about your corpus.

[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) also implements RRF, but **k defaults to 2** and ranks are **zero-based**. Copying Elastic’s `k=60` into Qdrant is a different formula. Weaviate’s default since **v1.24** is **Relative Score Fusion**, not RRF.

## Reranking in RAG

**Reranking in RAG** is a second stage. It is not hybrid search.

[LangChain](https://docs.langchain.com/oss/python/langchain/retrieval-optimization): if results are roughly relevant but poorly ordered, rerank. Fetch a **broad** set (they show `k=20`), then keep a **small** set (`top_n=4`). Their example calls Cohere’s [`rerank-v5.0-pro`](https://docs.cohere.com/docs/rerank). Cohere describes Rerank as sorting by semantic relevance on keyword, vector, or hybrid results so you send fewer tokens to the LLM — a product claim, not a guarantee for every domain.

A **cross-encoder reranker** reads query and passage *together*; a bi-encoder encodes them separately. That is why you only rerank a shortlist, and why a reranker cannot invent a passage first-stage retrieval never fetched. LangChain’s common pipeline is filter → hybrid (broad) → rerank (small). Measure it on your own set.

## Hybrid Search in LangChain

**Hybrid search in LangChain** is the weekend lab that maps to Monk’s stack without a fake “hybrid search week.”

[LangChain](https://docs.langchain.com/oss/python/langchain/retrieval-optimization) documents two paths: **native hybrid** on a store that already supports it, or **DIY fusion** with `BM25Retriever` (`rank_bm25`; in-memory over the same chunks) plus reciprocal rank fusion. Their example uses `smoothing=60`:

```python
def reciprocal_rank_fusion(result_lists, smoothing=60):
    scores, docs_by_key = {}, {}
    for docs in result_lists:
        for rank, doc in enumerate(docs):
            key = doc.page_content
            docs_by_key[key] = doc
            scores[key] = scores.get(key, 0) + 1 / (smoothing + rank)
    ranked = sorted(scores, key=scores.get, reverse=True)
    return [docs_by_key[key] for key in ranked]
```

Retrieve `k=10` from dense and from BM25, fuse, keep the top 4 (or pass a larger fused list into a reranker). If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). The live [AI Agent Engineering](/courses/ai-agent-engineering) page lists **Week 2 — Planning, Routing & RAG** (ingest, chunk, index, retrieve). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 3** is RAG; **Module 4** is LangChain. [Contact us for pricing](/contact).

## A First Lab for Working Professionals in the US and Canada

You do not need a course titled “hybrid search.” You need a labeled query set and two retrievers: mix paraphrases with IDs from a Texas inbox or an Ontario policy PDF, label the top-5 chunk, then run **vector-only**, **BM25-only**, and **hybrid (RRF)**. Keep the winner; try rerank on its top 20. Only then wire the retriever as a tool in an [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) loop.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already building RAG in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day): LangChain + LangGraph, and Google ADK with a knowledge base. The live page does **not** print a start clock and does **not** name hybrid search as a week title; Week 2’s retrieve step is where this lab lives. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is hybrid search in RAG?

A retrieval pattern that runs keyword (usually BM25) search and dense vector search for the same question, then fuses the ranked lists. It is the ranking step, not the whole RAG system.

### What is the difference between hybrid search and vector search?

Vector search ranks by embedding similarity only. Hybrid search adds a lexical retriever and combines the two rankings. Semantic search here is the dense half, not a third mode.

### What is BM25, and why combine it with embeddings?

BM25 is Elasticsearch’s default lexical ranker (term frequency, rarity, length). Embeddings catch paraphrases; BM25 catches IDs and rare tokens.

### What is Reciprocal Rank Fusion (RRF)?

Add `1 / (k + rank)` across lists so you never mix raw BM25 scores with cosine. Elastic uses 1-based rank and default `k=60`. Qdrant defaults to `k=2` with 0-based ranks.

### What is reranking in RAG, and is it the same as hybrid search?

No. Hybrid search builds a candidate list from two retrievers. A reranker (often a cross-encoder) re-scores that shortlist. You can use either without the other.

### How do I implement hybrid search in LangChain / Python?

If the vector store supports native hybrid, turn that on. Otherwise use `BM25Retriever` plus reciprocal rank fusion over the same chunks, then evaluate on your own queries.

### When should I use hybrid search instead of vector-only retrieval?

When queries mix identifiers or rare keywords with paraphrases. If your eval set is only paraphrases, measure first; BM25 can dilute a strong dense ranking.

### Should a working professional in the US or Canada learn hybrid search?

Yes if you ship RAG over real documents. Learn vector search first, then add BM25 and a labeled top-k eval. Monk’s path is weekends, Eastern time. Contact us for pricing. More guides on the blog.

## Treat hybrid search as two retrievers, not a slogan.

The useful unit is one eval set where you can see BM25 catch an ID that cosine missed — and a fusion formula whose `k` you actually read.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
