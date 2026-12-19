---
title: "What Is AI Agent Memory? Short-Term vs Long-Term"
slug: "2026-12-19-what-is-ai-agent-memory"
description: "What is AI agent memory? Short-term vs long-term, LangGraph checkpointer vs store, and how US/Canada learners add memory. Contact us for pricing."
date: "2026-12-19"
tags: ["AI Agent Memory", "LangGraph", "AI Agents", "Checkpointer", "Long-Term Memory"]
author: "Showmik Bose"
---

**What is AI agent memory?** It is storage you attach to an agent so the next turn — or the next session — can use facts that are not in the model weights: the current thread, a user preference, a past tool result. If you are in Maryland, Texas, Ontario, or Alberta and job posts name “memory,” “checkpointer,” or “store” next to LangGraph, this is that layer. For United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [vector databases](/blog/2026-11-01-what-is-vector-database-why-use-it), [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use). Those cover the loop, the index, and retrieval. This post is **what the agent keeps**.

## What Is AI Agent Memory

[IBM](https://www.ibm.com/think/topics/ai-agent-memory) defines **AI agent memory** as the ability to store and recall past interactions so the agent can decide better next time. An LLM call is stateless — **the memory component must be added**. A thermostat that only reads the current temperature has no memory; one that stores yesterday’s pattern does.

[LangChain’s memory overview](https://docs.langchain.com/oss/python/concepts/memory) uses the sentence job posts mean: a system that remembers previous interactions so the agent can learn from feedback and adapt to preferences. [Anthropic’s 6 November 2026 note](https://www.anthropic.com/research/components-of-agent-memory) is tighter: **agent memory** is knowledge kept **between sessions**. It is not a weight update, not “the model still sees this chat,” and not [compaction](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) (a summary that replaces old turns so the *same* window can continue).

Two things that are *not* AI agent memory:

- **A longer context window.** More tokens delay the overflow. They do not persist across process restarts, and [Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) still treats a full window as **context rot** — recall gets worse as the window fills.
- **A vector database of the company wiki.** That is a knowledge base. See [what a vector database is](/blog/2026-11-01-what-is-vector-database-why-use-it). Memory is what *this* agent wrote about *this* user or *this* run.

Monk is **online only** — no US or Canadian campus. Your lab is a laptop, a `thread_id`, and a store you can inspect.

## Short-Term vs Long-Term Memory in AI Agents

**Short-term vs long-term memory** is a *scope* choice, not a brand of database.

| | Short-term (thread-scoped) | Long-term (cross-thread) |
| --- | --- | --- |
| What LangChain calls it | [Short-term memory](https://docs.langchain.com/oss/python/langchain/short-term-memory): message history in agent **state** | [Long-term memory](https://docs.langchain.com/oss/python/langchain/long-term-memory): JSON documents in a **store** |
| LangGraph primitive | [Checkpointer](https://docs.langchain.com/oss/python/langgraph/checkpointers) + `thread_id` | [Store](https://docs.langchain.com/oss/python/langgraph/stores) + a namespace (often `user_id`) |
| Lives until | The thread ends, you delete it, or the in-memory saver restarts | You update or delete the item |
| First use | “What did they just say?” Pause, resume, human-in-the-loop | “They prefer CAD invoices.” Facts that must survive a new chat |

[LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence) compiles both: a checkpointer for the current thread, a store for durable facts. **`InMemorySaver` / `MemorySaver` do not persist between restarts**. A demo that “remembers” until you restart the kernel is still RAM.

Short-term still overflows. LangChain’s [short-term memory page](https://docs.langchain.com/oss/python/langchain/short-term-memory) names the fix: trim messages, or run **`SummarizationMiddleware`**. Anthropic’s related name is **compaction**. Saving every tool dump is how you buy context rot.

## AI Agent Memory Types: Semantic, Episodic, Procedural

**AI agent memory types** in hiring language follow [CoALA](https://arxiv.org/abs/2309.02427) (Princeton; TMLR 2024) and LangChain’s [overview table](https://docs.langchain.com/oss/python/concepts/memory):

| Type | What is stored | Agent example | First implementation |
| --- | --- | --- | --- |
| **Semantic** | Facts | “User wants refunds in CAD.” | One JSON profile, or a small collection in the store |
| **Episodic** | Experiences (what happened) | Last refund that needed a human | A log with timestamps; few-shot traces, not a novel |
| **Procedural** | How to act | The system prompt, a runbook, a skill | Code + prompt; rarely a fine-tune on weekend one |

Semantic memory is **not** “semantic search.” LangChain’s overview: the first is psychology (facts); the second is an embedding lookup. A vector index can retrieve memories; that does not make the company wiki “the agent’s memory.”

Write **less**. Anthropic’s [components post](https://www.anthropic.com/research/components-of-agent-memory) is a lab story, not a SLA: a model that wrote hundreds of Pokémon notes progressed worse than one that kept a small `global.md`. A Texas support bot that stores every “hi” retrieves noise on Monday.

## AI Agent Memory Architecture: Checkpointer vs Store

**LangGraph checkpointer vs store** is the architecture learners actually implement.

| | Checkpointer | Store |
| --- | --- | --- |
| Persists | Graph **state** snapshots | Application key-value data |
| Scope | One **thread** | Across threads |
| Access | Pass `thread_id` in config | `put` / `search` from a node |
| Use for | Continuity, HITL, time travel, crash resume | Preferences, facts, shared notes |

That table is [LangGraph’s own](https://docs.langchain.com/oss/python/langgraph/persistence). A [multi-agent](/blog/2026-12-17-what-is-a-multi-agent-system) supervisor still needs it: the lead’s thread is not the user’s long-term profile.

Tutorials that `from langchain.memory import ConversationBufferMemory` are stale. That class (and `ConversationStringBufferMemory`) lives in **`langchain-classic`**, is **deprecated since 0.3.1**, and is scheduled for **removal in 2.0** — the [classic reference](https://reference.langchain.com/python/langchain-classic/memory/buffer/ConversationStringBufferMemory) points at `create_agent` plus a checkpointer or the Store API. Same split as [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph). Monk teaches **LangChain + LangGraph** and **Google ADK**, not Mem0.

## Agent Memory vs RAG

**Agent memory vs RAG** is a write-path difference, not two vector logos.

- **RAG** retrieves documents you ingested (policy PDF, FAQ). The user did not “teach” the chunk. Architecture: [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).
- **Memory** is what the agent *committed* about a person, a ticket, or a run. IBM lists RAG as one *technique* for long-term recall, not as a synonym.

Dumping chat history into the same index as the employee handbook is how you retrieve a six-month-old wrong policy. Keep the wiki in RAG. Keep “this customer already verified identity” in the store, and [evaluate](/blog/2026-12-16-what-is-llm-evaluation) that you loaded it. [MCP](/blog/2026-12-15-what-is-mcp-in-ai) can expose a memory folder as a tool — still a store behind a protocol.

## How to Add Memory to an AI Agent (LangGraph)

**How to add memory to an AI agent** for a first US/Canada portfolio piece:

1. **Ship one agent with tools** and a `thread_id`. If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).
2. **Short-term:** `create_agent(..., checkpointer=InMemorySaver())` for the laptop; swap to `PostgresSaver` before anyone else hits the URL ([short-term memory](https://docs.langchain.com/oss/python/langchain/short-term-memory), [persistence](https://docs.langchain.com/oss/python/langgraph/persistence)). Resume the same `thread_id`. That is conversational memory.
3. **Fit the window:** trim, or `SummarizationMiddleware`. Do not wait for the API to 400.
4. **Long-term:** compile with a [store](https://docs.langchain.com/oss/python/langchain/long-term-memory). Write **one** namespaced fact (`user_id`, `"memories"`) you would defend in a review: preferred currency, last ticket id. Read it on the next thread.
5. **Google ADK:** project 2 on Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) page is a support agent that **remembers context across conversations**. Same idea, different SDK: session vs user memory, not a new taxonomy.
6. **Trace it** (Langfuse / Langsmith are on the live stack) and put a URL on it. A `MemorySaver` notebook is still a demo.

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program, Module 5 Agentic AI) is the one-agent on-ramp before Week 3 memory. [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn This

For a working professional, the useful unit is **Week 3**, not a new product name.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). **Week 3 — Memory, Reflection & Evals**: short and long-term memory, then the [evals](/blog/2026-12-16-what-is-llm-evaluation) you run on recall. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is AI agent memory?

Storage you add so an agent can reuse prior interactions. [IBM](https://www.ibm.com/think/topics/ai-agent-memory): LLMs do not remember by themselves. [LangChain](https://docs.langchain.com/oss/python/concepts/memory): a system that remembers previous interactions.

### What is the primary purpose of AI agent memory capabilities?

So the next decision can use past context — preferences, outcomes, rules — without the user repeating them. That is IBM’s “store and recall” line. It is not a bigger context window.

### Short-term vs long-term memory in AI agents — what’s the difference?

**Short-term** is one thread (checkpointer + `thread_id`). **Long-term** is across threads (store + namespace). [Persistence docs](https://docs.langchain.com/oss/python/langgraph/persistence). RAM savers die on restart.

### What are the types of AI agent memory (semantic, episodic, procedural)?

[CoALA](https://arxiv.org/abs/2309.02427) / LangChain: **semantic** = facts, **episodic** = what happened, **procedural** = how to act (prompt + code). You do not need four databases on weekend one.

### How do I add memory to an AI agent in LangGraph?

`create_agent` + a **checkpointer** for the thread, then a **store** for one durable fact. Replace `ConversationBufferMemory`. Trim or summarize before the window fills. [Short-term](https://docs.langchain.com/oss/python/langchain/short-term-memory) and [long-term](https://docs.langchain.com/oss/python/langchain/long-term-memory) docs.

### What is a LangGraph checkpointer vs a store?

Checkpointer: snapshots of graph state for one thread (chat, HITL, resume). Store: key-value facts any thread can search. [LangGraph’s table](https://docs.langchain.com/oss/python/langgraph/persistence).

### Is agent memory the same as RAG?

No. RAG retrieves ingested docs. Memory is what the agent committed about a user or a run. They can share a vector index; they should not share one unfiltered pile. [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).

### Does ChatGPT have memory — and is that what job posts mean?

A single ChatGPT thread is short-term context (IBM’s STM example). A product “Memory” switch is a vendor long-term store. Job posts that name LangGraph mean **checkpointer + store** (or ADK session/user memory), not a consumer chat toggle.

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas and Alberta (ABT, UTC−6) before you enroll. Then Week 3 of [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## Remember on purpose, not by accident

**What is AI agent memory** is not a vector logo on a slide. It is a contract: what lives in this thread, what is written to the store, and how you [evaluate](/blog/2026-12-16-what-is-llm-evaluation) that a Maryland or Alberta user is not asked for the same fact twice. Start with a checkpointer. Add one namespaced preference. Leave the wiki in RAG.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai).
