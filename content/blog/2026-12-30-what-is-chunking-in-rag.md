---
title: "What Is Chunking in RAG? Recursive, Semantic, and Late"
slug: "2026-12-30-what-is-chunking-in-rag"
description: "What is chunking in RAG? Recursive, semantic, and late strategies for US/Canada learners. Contact us for pricing."
date: "2026-12-30"
tags: ["Chunking", "RAG", "LangChain", "Semantic Chunking", "Late Chunking"]
author: "Showmik Bose"
---

**What is chunking in RAG?** It is the ingest step that **splits source documents into smaller passages before you embed and index them**, so a retriever can return a unit the generator can actually use. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “chunking,” `RecursiveCharacterTextSplitter`, or semantic chunking next to RAG, this is that step. United States and Canada learners only (USD/CAD, Eastern time). Monk is **online only** — no US or Canadian campus. [Contact us for pricing](/contact).

Related: [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) (how you *rank* chunks), [vector databases](/blog/2026-11-01-what-is-vector-database-why-use-it) (how you *store* them), [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) (retrieval as a tool).

## What Is Chunking in RAG

[LangChain’s chunking guide](https://docs.langchain.com/oss/python/langchain/chunking) states the job: **chunking splits source documents into smaller pieces before you embed and index them**. Boundaries decide what a retriever can return. A chunk that mixes several topics dilutes its embedding. A chunk that splits one idea across two pieces hides context from the model.

[Pinecone](https://www.pinecone.io/learn/chunking-strategies/) uses the same definition: break large text into smaller segments. Embedding models have **context windows** — tokens past the limit are truncated before the vector is built — and the chunk still has to be useful to search over. A passage that only makes sense with a heading two pages up will not match “What’s the water-damage deductible on POL-4412?”

A Maryland claims desk makes it concrete: a 40-page homeowners PDF is not one vector. You split it so “water-damage deductible” and `POL-4412` can live in retrievable units, then [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) ranks them. After retrieval you still [evaluate](/blog/2026-12-16-what-is-llm-evaluation) and [curate the window](/blog/2026-12-25-what-is-context-engineering). Chunking is the cut *inside* retrieval, not [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).

## Chunk Size and Overlap

There is no universal **best chunk size for RAG**. [LangChain](https://docs.langchain.com/oss/python/langchain/chunking): small chunks produce focused embeddings but may lack surrounding context; large chunks carry more context but blur topics and spend more tokens per hit. **Chunk overlap** repeats a strip of text so an idea on a boundary still appears whole in at least one chunk. LangChain starts at **10% to 20%** overlap — their recursive example is `chunk_size=1000` characters and `chunk_overlap=200`.

Character count is a proxy. Embedding models limit and bill by **tokens**. The same guide shows `from_tiktoken_encoder` with `chunk_size=256` tokens and `chunk_overlap=32` (`cl100k_base`). Other providers tokenize differently.

| If retrieval | Adjust (LangChain) |
| --- | --- |
| Returns fragments that lack context | Increase chunk size or overlap |
| Returns long chunks padded with irrelevant text | Decrease chunk size |
| Cuts related ideas across two chunks | Increase overlap, or split on structure |

Pinecone’s [chunk expansion](https://www.pinecone.io/learn/chunking-strategies/) is the post-retrieval cousin: fetch neighbors of a hit so the generator sees a window, not only the matched slice.

## Recursive Chunking (RecursiveCharacterTextSplitter)

**Recursive chunking** is LangChain’s recommended default for generic text. [`RecursiveCharacterTextSplitter`](https://docs.langchain.com/oss/python/langchain/chunking) walks a descending list of separators — paragraphs, then sentences, then words — and keeps related text together whenever it fits the target size. [Pinecone](https://www.pinecone.io/learn/chunking-strategies/) documents the default order as `["\n\n", "\n", " ", ""]`.

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,      # characters
    chunk_overlap=200,
    add_start_index=True,  # offset in the source document
)
chunks = splitter.split_documents(docs)
```

When the file has structure, split on that first. LangChain’s `MarkdownHeaderTextSplitter` cuts on named headers and writes them into metadata; a size-based splitter then handles leftover long sections. Source code uses `from_language` (their Python example: `chunk_size=500`, `chunk_overlap=0`). **Fixed-size chunking** is a hard token window with no separator walk — Pinecone’s common start; recursive is the LangChain content-aware version.

## Semantic Chunking vs Recursive Chunking

**Semantic chunking** places a boundary where the topic shifts, not at a fixed size. [LangChain](https://docs.langchain.com/oss/python/langchain/chunking): compare embeddings of adjacent sentences and start a new chunk when similarity drops. You embed the document *while* splitting it. `SemanticChunker` lives in the **unmaintained** `langchain-experimental` package — prefer recursive or structure-aware splits for new work.

[Pinecone](https://www.pinecone.io/learn/chunking-strategies/) traces the notebook pattern to Greg Kamradt: group each sentence with neighbors, embed the groups, cut where semantic distance jumps. Recursive is cheap and size-bounded; semantic can keep a theme together — or emit tiny or huge chunks if the threshold is wrong. Measure both.

## Late Chunking vs Contextual Retrieval

**Late chunking** is not a third way to pick boundaries. [Jina AI (22 August 2024)](https://jina.ai/news/late-chunking-in-long-context-embedding-models/) runs a **long-context embedding model** over the whole document (or as much as fits), then **mean-pools** the token vectors inside each chunk. Boundaries are applied *after* the transformer, so each chunk vector is conditioned on surrounding tokens — “the city” later in an article can carry “Berlin” from earlier.

Jina’s [follow-up](https://jina.ai/news/what-late-chunking-really-is-and-what-its-not-part-ii/): the model must support a long context (they discuss **8192** tokens on `jina-embeddings-v2` / `v3`), expose token-level outputs, and use **mean pooling**. CLS or max pooling is not this method.

**Contextual retrieval** is a different fix. [Anthropic (19 September 2024)](https://www.anthropic.com/research/contextual-retrieval) prepends a short, chunk-specific explanation — usually **50–100 tokens** — *before* embedding and *before* BM25, so “The company’s revenue grew by 3%…” names ACME Corp and Q2 2023. Anthropic reports fewer failed retrievals **on their eval**; that is their result, not a guarantee for your corpus. Late chunking changes *pooling*; contextual retrieval changes *the indexed text*. Both still need a splitter.

## Hierarchical Chunking and Parent Document Retrieval

**Hierarchical chunking** (parent–child) and LangChain’s **small-to-big** pattern separate match from answer: embed small chunks, then return the larger passage that contains the hit. [`ParentDocumentRetriever`](https://reference.langchain.com/python/langchain-classic/retrievers/parent_document_retriever/ParentDocumentRetriever) in `langchain-classic` searches children and returns the parent (raw document **or** a larger chunk). That is not [hybrid search](/blog/2026-12-29-what-is-hybrid-search-in-rag) and not late pooling. **Sentence window retrieval** (often LlamaIndex-named) embeds a sentence and returns neighbors — the same idea as Pinecone’s chunk expansion. Monk’s syllabus names LangChain + LangGraph, not LlamaIndex.

## Chunking in LangChain

**How to chunk documents for RAG in Python** maps to Monk’s stack without a fake “chunking week.”

1. Load documents with a parser that preserves headings and tables. A brilliant splitter on a smashed two-column PDF still indexes garbage.
2. Split: recursive, plus Markdown headers if you have them. Start at LangChain’s `1000` / `200` characters or the token example `256` / `32`.
3. Attach metadata: source, section, `add_start_index=True`.
4. Embed and index in a [vector database](/blog/2026-11-01-what-is-vector-database-why-use-it).
5. Retrieve, then optionally expand or swap in a parent.
6. [Evaluate](/blog/2026-12-16-what-is-llm-evaluation) on a fixed query set before you try semantic or late.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [AI Agent Engineering](/courses/ai-agent-engineering) **Week 2** is Planning, Routing & RAG (ingest, chunk, index, retrieve). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 3** is RAG; **Module 4** is LangChain. [Contact us for pricing](/contact).

## A First Lab for Working Professionals in the US and Canada

You do not need a course titled “chunking.” You need one messy PDF — a Texas policy or an Ontario handbook — and a labeled top-k. Run **recursive at two sizes**, keep the winner, then try Markdown-header splits if the file has headings. Only then try parent-document return or late pooling, and wire the retriever as a tool in an [agentic RAG](/blog/2026-12-23-what-is-agentic-rag) loop.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already building RAG in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day): LangChain + LangGraph, and Google ADK with a knowledge base. The live page does **not** print a start clock and does **not** name chunking as a week title. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is chunking in RAG?

The ingest step that splits source documents into smaller passages before embedding and indexing — how you cut the text, not how you rank it.

### Why is chunking important in RAG, and how does it work?

Embedding models have context windows, and a retriever returns chunks, not whole PDFs. Split, embed, store, retrieve.

### What is recursive chunking / RecursiveCharacterTextSplitter?

LangChain’s default: paragraph breaks, then sentences, then words, targeting a size (example: 1000 characters, 200 overlap).

### What is semantic chunking, and is it better than recursive?

It cuts where sentence-embedding similarity drops. LangChain treats SemanticChunker as experimental; compare both on your labeled set.

### What is late chunking, and how is it different from contextual retrieval?

Late chunking embeds the long document first, then mean-pools token vectors inside each boundary (Jina). Contextual retrieval prepends a short explanation before embedding and BM25 (Anthropic).

### What is a good RAG chunk size and overlap?

No universal number. LangChain starts at 1000 characters / 200 overlap (about 10–20%) or a token-based 256 / 32.

### What is hierarchical chunking / a parent document retriever?

Embed small children for matching; return a larger parent for generation. Not the same as hybrid search.

### Should a working professional in the US or Canada learn chunking strategies?

Yes if you ship RAG over real documents. Learn recursive splitting and a labeled top-k first. Monk’s path is weekends, Eastern time. Contact us for pricing. More guides on the blog.

## Treat chunking as boundaries, not a slogan.

The useful unit is one eval set where a heading or an ID survives the cut — and a splitter whose size and overlap you actually measured.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
