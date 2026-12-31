---
title: "What Is Graph RAG? Knowledge Graphs vs Vector RAG"
slug: "2026-12-31-what-is-graph-rag"
description: "What is Graph RAG? Knowledge graphs vs vector RAG for US/Canada learners. Microsoft GraphRAG, Neo4j. Contact us for pricing."
date: "2026-12-31"
tags: ["Graph RAG", "RAG", "Knowledge Graphs", "Microsoft GraphRAG", "Neo4j"]
author: "Showmik Bose"
---

**What is Graph RAG?** It is retrieval-augmented generation that looks up **entities and the relationships between them**, not only passages whose embeddings sit near the question. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “GraphRAG,” a knowledge graph, or Neo4j next to RAG, this is that index shape. United States and Canada learners only (USD/CAD, Eastern time). Monk is **online only** — no US or Canadian campus. [Contact us for pricing](/contact).

Related: [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) (retrieval as a *tool in a loop*), [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) (how you *rank* chunks), [chunking](/blog/2026-12-30-what-is-chunking-in-rag) (how you *split* them), [vector databases](/blog/2026-11-01-what-is-vector-database-why-use-it) (how you *store* embeddings).

## What Is Graph RAG

[Microsoft’s GraphRAG docs](https://microsoft.github.io/graphrag/) define it as a **structured, hierarchical** approach to RAG, as opposed to “naive semantic-search approaches using plain text snippets.” The process extracts a **knowledge graph** from raw text, builds a **community hierarchy**, writes summaries for those communities, and uses those structures at query time.

[Neo4j](https://neo4j.com/blog/genai/what-is-graphrag/) (24 March 2026) uses the same idea without requiring Microsoft’s library: basic RAG ranks **isolated text fragments**; Graph RAG retrieves **connected facts** — nodes, typed edges, and attributes — so a multi-hop question can follow a path the embedding never saw as one chunk.

A Maryland claims desk makes it concrete. “What’s the water-damage deductible on POL-4412?” often lives in **one** paragraph — [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) plus a [vector database](/blog/2026-11-01-what-is-vector-database-why-use-it) is the right first system. “Which vendors of our top-five commercial insureds had a water-damage claim last year?” is **not** in one chunk. You need the *join*: insured → vendor → claim. That join is Graph RAG. After retrieval you still [evaluate](/blog/2026-12-16-what-is-llm-evaluation) and [curate the window](/blog/2026-12-25-what-is-context-engineering). Graph RAG is the cut *inside* the index, not [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).

## How Does Graph RAG Work

**Graph RAG architecture** is ingest → graph → retrieve over structure → generate. Implementations differ, but the moving parts repeat:

1. **Split** source documents into analyzable units. Microsoft calls these [TextUnits](https://microsoft.github.io/graphrag/index/default_dataflow/) (default **1200** tokens). You still [chunk](/blog/2026-12-30-what-is-chunking-in-rag); the graph does not replace a splitter.
2. **Extract** entities (people, orgs, policies, products) and **relationships** (insured-by, supplies, cites). Microsoft’s default path uses an LLM per TextUnit, then merges duplicates and summarizes descriptions. Optional **claims** (time-bounded statements) are off by default because they need prompt tuning.
3. **Store** the graph — in files, a graph database, or both — and keep a pointer from each edge back to the source chunk. A triple without provenance is a rumor.
4. **Retrieve** by finding a start node (vector, full-text, or an identifier), then **traversing** neighbors or precomputed summaries, then handing the generator chunks *and* the paths.
5. **Generate** only from that context. A fluent graph walk is still untrusted text ([guardrails](/blog/2026-12-22-what-are-llm-guardrails)).

Microsoft’s first paper, [*From Local to Global*](https://arxiv.org/abs/2404.16130) (April 2024), is the query-focused-summarization write-up of that pipeline. Neo4j’s [manifesto](https://neo4j.com/blog/genai/graphrag-manifesto/) splits two graphs you can combine: a **lexical** graph of documents and chunks, and a **domain** graph of the business.

## Graph RAG vs Vector RAG

**Graph RAG vs vector RAG** (and **vs traditional / naive RAG**) is the comparison Google Suggest returns. They are not two names for cosine similarity.

| Retriever | What it matches | Typical miss |
| --- | --- | --- |
| **Vector / baseline RAG** | Passages near the query in embedding space | Joins, IDs, “themes across the corpus” |
| **Keyword / BM25** | Exact tokens | Paraphrases ([hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) is the mix) |
| **Graph RAG** | Entities, edges, communities, paths | Questions whose answer *is* one paragraph |

Microsoft’s docs name two baseline failures: **connecting the dots** across shared attributes, and **holistic** questions over a large collection (“what are the main themes?”). Vector search is not wrong there — it is the wrong *data structure*. If a Texas employee handbook already answers “What’s the PTO accrual?” in one section, a graph is extra extraction cost for a lookup [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) already wins.

Do not ship a graph because a blog said so. [Measure](/blog/2026-12-16-what-is-llm-evaluation) on a fixed question set split into *single-chunk* vs *multi-hop*. If almost every gold answer sits in one passage, stay on vectors.

## Microsoft GraphRAG: Index, Communities, and Query Modes

**Microsoft GraphRAG** is one implementation, not the definition. The [indexing dataflow](https://microsoft.github.io/graphrag/index/default_dataflow/) is:

- Chunk into **TextUnits**.
- Extract entities and relationships (FastGraphRAG uses NLP instead of an LLM and skips claims).
- Cluster with the **hierarchical Leiden** algorithm into **communities**.
- Write an LLM **community report** at each level (a report on the whole graph at the top; a local cluster lower down).
- Embed entity descriptions, TextUnit text, and community reports for later search.

At query time the [query overview](https://microsoft.github.io/graphrag/query/overview/) names four modes:

- **Global Search** — corpus-level questions, using community summaries.
- **Local Search** — a specific entity, fanning out to neighbors and source chunks.
- **DRIFT Search** — local neighborhood **plus** community context.
- **Basic Search** — ordinary top-*k* vector RAG, when that is the right tool.

Prompt tuning is not optional on their page: using the library “out of the box may not yield the best possible results.” That is their warning, not a Monk lab.

## Knowledge Graph RAG with Neo4j

**Knowledge graph RAG** is the same pattern with a property graph you can query. [Neo4j](https://neo4j.com/blog/genai/what-is-graphrag/) starts with vector, full-text, or spatial search to find **entry nodes**, then follows relationships, filters, and ranks before the augmentation step. Retriever types they list include neighborhood traversal, path traversal, global (precomputed) summaries, query templates, **Text2Cypher**, and **agentic** retrievers as tools in a loop.

A typical Cypher-shaped lab (their `VectorCypherRetriever` example) is: vector-hit a chunk, walk **one or two hops** on non-chunk edges, return chunk text **and** `entity - REL -> entity` lines. Unbounded paths (`[*1..10]`) are how graph agents blow up a database — cap the hop count.

Monk’s syllabus names **LangChain + LangGraph** and vector databases (Pinecone, Chroma, FAISS). It does **not** name Neo4j, Cypher, or Leiden. Cite Neo4j to learn the pattern; do not treat it as a week title.

## Lazy Graph RAG and GraphRAG Zero

**Lazy Graph RAG** is Microsoft Research’s [25 November 2024](https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/) follow-on: a graph-enabled RAG that **does not summarize the corpus up front**. Indexing looks like vector RAG; LLM work waits until the question arrives. Their blog reports indexing cost as a small fraction of full GraphRAG **on their evals** — that is their result, not a quote for your PDF dump.

**GraphRAG Zero** is the later generation in Microsoft’s [17 November 2026 story](https://www.microsoft.com/en-us/research/story/the-evolution-of-graphrag-advancing-systems-and-evaluation-together/): an **embedding-derived** graph that can skip LLM calls at index time and, in a real-time configuration, at retrieval time too. They ship it as an option in **Foundry IQ (Azure AI Search)**. Their 50-chunk study (assertion coverage vs vector RAG) is **their research eval**, not a Foundry SLA and not a number to copy into a pitch. Suggest also returns **LightRAG vs GraphRAG** — another paper, not a ranking we will invent.

## Graph RAG vs Agentic RAG vs Hybrid Search

Three Suggest children, three different axes:

- **[Hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag)** changes *ranking* (BM25 + dense, then fusion). The index is still chunks.
- **[Agentic RAG](/blog/2026-12-23-what-is-agentic-rag)** changes *control* (decide, retrieve, grade, rewrite). The index can stay flat.
- **Graph RAG** changes *representation* (nodes and edges). You can wrap a graph retriever as a tool; that is **agentic Graph RAG**, not a synonym.

They compose. Start with a labeled top-*k* on [chunked](/blog/2026-12-30-what-is-chunking-in-rag) vectors. Add hybrid when IDs and paraphrases both matter. Add a graph when the labeled misses are **joins**. Add an agent when one retrieval is not enough.

## A First Lab for Working Professionals in the US and Canada

You do not need a course titled “Graph RAG.” You need twenty real questions from a Texas policy binder or an Ontario handbook.

1. Label each question **single-chunk** or **multi-hop** (the answer needs facts from two documents linked by an entity).
2. Run ordinary vector RAG. Record recall on each group.
3. If the multi-hop group is large and its recall is poor, try the cheap middle: store extracted entity names as **chunk metadata**, retrieve, then retrieve again filtered to those entities — still no graph database.
4. Only then extract a tiny graph (one entity type, one relationship, hop cap of **two**) and [evaluate](/blog/2026-12-16-what-is-llm-evaluation) again. Wire the retriever as a tool in an [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) loop if a second hop should be a *decision*, not a default.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 3** is RAG with vector databases; **Module 4** is LangChain; **Module 5** is Agentic AI. [AI Agent Engineering](/courses/ai-agent-engineering) **Week 2** is Planning, Routing & RAG (ingest, chunk, index, retrieve). Neither page names Graph RAG as a module. [Contact us for pricing](/contact).

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already building RAG in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day): LangChain + LangGraph, and Google ADK with a knowledge base. The live page does **not** print a start clock. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is Graph RAG?

Retrieval that uses a knowledge graph of entities and relationships — not only nearest-neighbor chunks — so the generator can follow connections a flat vector index cannot see.

### How does Graph RAG work?

Split text, extract entities and edges, store them with pointers back to source chunks, retrieve by starting at a node and traversing or reading community summaries, then generate from that context.

### Graph RAG vs vector RAG — what’s the difference?

Vector RAG ranks similar passages. Graph RAG walks typed relationships. Use vectors when the answer is in one section; use a graph when the answer is a join.

### What is Microsoft GraphRAG?

Microsoft Research’s library: TextUnits, LLM (or NLP) extraction, Leiden communities, community reports, then Global / Local / DRIFT / Basic query modes. One implementation of Graph RAG.

### What is knowledge graph RAG (Neo4j)?

The same idea in a graph database: find a start node with vector or full-text search, traverse, return connected facts. Neo4j documents this; it is not a Monk syllabus product.

### What is Lazy Graph RAG, and what is GraphRAG Zero?

LazyGraphRAG defers LLM work to query time (Microsoft Research, 2024). GraphRAG Zero (2026) uses an embedding-derived graph and can skip LLM calls at index — and, in one configuration, at retrieval. Both are Microsoft generations, not required labs.

### Graph RAG vs agentic RAG vs hybrid RAG — what’s the difference?

Hybrid = how you *rank* chunks. Agentic = whether you *loop*. Graph = how you *represent* entities. They compose; they are not synonyms.

### Should a working professional in the US or Canada learn Graph RAG?

Yes if your questions are multi-hop joins over real documents — after you can ship and [evaluate](/blog/2026-12-16-what-is-llm-evaluation) vector RAG. Monk’s path is weekends, Eastern time. Contact us for pricing. More guides on the blog.

## Treat Graph RAG as a join, not a slogan.

The useful unit is a question whose answer does not live in one chunk — and a hop limit you actually measured.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
