---
title: "What Is Context Engineering in AI?"
slug: "2026-12-25-what-is-context-engineering"
description: "What is context engineering? vs prompt engineering, context rot, window management, and a first lab for US/Canada learners. Contact us for pricing."
date: "2026-12-25"
tags: ["Context Engineering", "Prompt Engineering", "AI Agents", "Context Window", "Agentic AI"]
author: "Showmik Bose"
---

**What is context engineering?** It is the craft of deciding **every token** the model sees on this turn — system instructions, tools, retrieved docs, MCP, history — and what to drop. Prompting writes the instructions. Context engineering curates the window. If you are in Maryland, Texas, Ontario, or Alberta and job posts name context engineering next to RAG or agents, this is that skill. United States and Canada learners only (USD/CAD, Eastern time). [Contact us for pricing](/contact).

Related: [prompt engineering skill stack](/blog/2026-12-12-prompt-engineering-skill-stack), [AI agent memory](/blog/2026-12-19-what-is-ai-agent-memory), [agentic RAG](/blog/2026-12-23-what-is-agentic-rag). Those cover hiring, persistence, and retrieval-as-a-tool. This post is **the window**.

## What Is Context Engineering

[IBM](https://www.ibm.com/think/topics/context-engineering) defines **context engineering** as deliberately designing, structuring, and optimizing the context given to an LLM so outputs stay accurate, relevant, and reliable. [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (29 September 2025) is operational: strategies for **curating the set of tokens at inference**, including everything that lands in the window besides the prompt.

[Google Cloud](https://cloud.google.com/discover/ai-context-engineering) (updated 23 April 2026) splits that window into persistent system instructions, semi-persistent memory, and transient dynamic data. [LangChain](https://www.langchain.com/blog/context-engineering-for-agents) (2 July 2025) quotes Andrej Karpathy: fill the context window with just the right information for the next step, treating the window like RAM.

Context, in this sense, is not “the conversation vibe.” It is the assembled payload: the system prompt, the user turn, retrieved documents, tool results, and leftover history. IBM lists those pieces explicitly. Agents read and rewrite that payload many times before they return an answer — which is why the craft shows up in **agentic AI**, not only in one-shot chat.

Monk is **online only** — no US or Canadian campus. Your lab is a laptop, one agent loop, and a token budget you can defend.

## Context Engineering vs Prompt Engineering

**Context engineering vs prompt engineering** is the comparison Google Suggest returns first.

| Practice | What you decide | When it happens |
| --- | --- | --- |
| **Prompt engineering** | The instructions: role, constraints, output format | Once, then you iterate the text |
| **Context engineering** | The full token set: tools, MCP, retrieved docs, history | **Every turn** |
| **Harness engineering** (related search) | The loop around the model: tool run, retries, sandbox | Runtime scaffolding — not the window |

Anthropic calls context engineering the **natural progression** of prompt engineering, not a replacement brand. IBM treats prompting as a **subset**. Both can be true: you still write a clear system prompt; you also decide which tool results stay, which docs to retrieve, and what history to drop.

The same Suggest cluster asks **context engineering vs RAG** and **vs memory**. RAG is one way to *select* tokens. Memory is how you *write* tokens outside the window and pull them back. Neither is the whole job. [MCP](/blog/2026-12-15-what-is-mcp-in-ai) is a connector; it is not curation.

## How Context Engineering Works for AI Agents

**Context engineering in agentic AI** is a loop, not a static prompt. LangChain groups the work into four moves:

| Move | What you do | First lab |
| --- | --- | --- |
| **Write** | Save notes outside the window (scratchpad, files, [memory](/blog/2026-12-19-what-is-ai-agent-memory)) | A `NOTES.md` the agent can read later |
| **Select** | Pull only what this step needs (tools, RAG, state fields) | One retriever tool; not the whole index |
| **Compress** | Summarize or trim so the window stays high-signal | Drop stale tool results; keep the path |
| **Isolate** | Split context across sub-agents or state fields | A sub-agent that returns a one-page brief |

Anthropic’s **just-in-time** pattern: keep identifiers (paths, queries, links) and load data with tools instead of stuffing the corpus up front. [Function calling](/blog/2026-12-20-what-is-function-calling-in-ai) is how those tools enter the window. [Agentic RAG](/blog/2026-12-23-what-is-agentic-rag) is retrieval as a tool the model may call twice.

Drew Breunig’s [How Long Contexts Fail](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html) (22 June 2025) names four failure modes LangChain repeats: **poisoning** (a hallucination stays in the window), **distraction** (the history overwhelms training), **confusion** (superfluous tools or docs steer the answer), **clash** (parts of the context disagree). Your first lab is to *see* which one you have — [trace it](/blog/2026-12-21-what-is-llm-observability) — then write, select, compress, or isolate.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).

## Context Rot, Compaction, and Context Window Management

**Context window management** is the practical half of the job. The window is the model’s working memory: everything it can attend to on this call. Bigger windows help. They do not make every extra token equally useful.

[Chroma’s 14 July 2025 report](https://www.trychroma.com/research/context-rot) evaluated **18 LLMs** and found performance **degrades as input length grows**, even on simple tasks. Anthropic names the same pattern **context rot**: as tokens pile up, recall from that context gets worse. They treat context as a finite **attention budget**. Liu et al.’s [Lost in the Middle](https://arxiv.org/abs/2307.03172) (2023) is the classic position result: models use the start and end of a long input better than the middle. Do not bury the constraint in a dump.

**Compaction** is Anthropic’s first lever for long-horizon work: summarize a conversation that is near the limit, then start a new window with that summary. **Trimming** is the cheaper cousin: drop old tool results with a rule, no extra model call. Anthropic’s [context editing](https://claude.com/resources/articles/context-management) (29 September 2025) clears stale tool results. On their **internal** agentic-search set, context editing plus a memory tool improved performance **39%** over baseline, and context editing alone **29%**. A **100-turn** web-search eval cut token use **84%** and finished runs that otherwise exhausted the window. Those numbers are Anthropic’s, on their tasks — not yours. [Evaluate](/blog/2026-12-16-what-is-llm-evaluation) after you compact; a summary that drops the constraint is a new bug.

Do not wait for the window to fill. Compaction that fires at 100% is compaction when the model is already worst.

## Context Engineering vs RAG vs Memory

| Layer | Question it answers | Lives where |
| --- | --- | --- |
| **Prompt** | How should the model behave? | System / user text |
| **RAG** | Which documents belong in *this* call? | Retrieved chunks in the window |
| **Memory** | What should persist *across* turns or sessions? | Checkpointer, store, files |
| **Context engineering** | What is the smallest high-signal token set **right now**? | The assembled window |

A Maryland support agent that pastes the whole knowledge base is not doing RAG well. An Alberta research agent that never writes a plan to a file will lose it when the window is compacted. HITL still belongs on irreversible writes ([human in the loop](/blog/2026-12-24-what-is-human-in-the-loop)); context engineering decides what the reviewer even sees.

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program): **Module 2** prompting, **Module 3** RAG, **Module 5** Agentic AI. [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn This

The useful unit is **one agent turn whose window you can explain**.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [MLOps Fundamentals](/courses/mlops-fundamentals) is the shipping half; GenAI is prompting → RAG → LangChain. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). **Week 2 — Planning, Routing & RAG**; **Week 3 — Memory, Reflection & Evals**; both projects **deployed**. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is context engineering?

The craft of designing and curating **everything the model sees at inference** — instructions, tools, retrieved data, and history — so the next output is more reliable. [IBM](https://www.ibm.com/think/topics/context-engineering). Anthropic: the **token set** you pass on this turn, not only the prompt.

### What is the difference between context engineering and prompt engineering?

**Prompt engineering** writes the instructions. **Context engineering** decides every token in the window on this turn and what to drop. Anthropic (29 September 2025) calls it a progression, not a replacement. IBM treats prompting as a subset.

### How does context engineering work for AI agents?

Each turn you **write** notes outside the window, **select** only what this step needs, **compress** stale history, or **isolate** work into a sub-agent. [LangChain](https://www.langchain.com/blog/context-engineering-for-agents) (2 July 2025). Just-in-time retrieval loads a path or query when needed instead of pasting the corpus.

### What is context rot?

The drop in recall and reliability as the context window fills. [Chroma](https://www.trychroma.com/research/context-rot) (14 July 2025) saw it across 18 LLMs even on simple tasks. Anthropic: an **attention budget** with diminishing returns.

### How do I manage the context window (compaction, trimming, just-in-time retrieval)?

Keep identifiers, retrieve on demand, trim old tool results, and **compact** (summarize and restart) before the window is full. Then eval that the summary still holds the constraint.

### Context engineering vs RAG vs memory — what's the difference?

RAG **selects documents** for this call. Memory **persists** facts across turns. Context engineering **assembles** the smallest high-signal window from prompts, retrieval, tools, and history.

### Why is context engineering important when building AI agents?

Agents loop. Each tool result competes for attention. Uncurated history causes poisoning, distraction, confusion, or clash ([Breunig](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html)). Bigger windows do not cancel that.

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas and Alberta (ABT, UTC−6). Then ship agents in [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## Curate the window. Then name what you left out.

**What is context engineering** is not a new job title on a resume. It is a turn a Maryland support bot or an Alberta research agent can defend: the smallest set of high-signal tokens, a place to write what will not fit, and a compact that does not drop the rule.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), [MLOps & GenAI](/courses/mlops-genai), and [MLOps Fundamentals](/courses/mlops-fundamentals).
