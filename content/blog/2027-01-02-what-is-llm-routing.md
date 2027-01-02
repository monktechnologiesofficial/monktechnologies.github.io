---
title: "What Is LLM Routing? Model and Agent Routers Explained"
slug: "2027-01-02-what-is-llm-routing"
description: "What is LLM routing? Model routing vs agent routers for US/Canada learners. Contact us for pricing."
date: "2027-01-02"
tags: ["LLM Routing", "AI Agents", "LangGraph", "Model Routing", "Semantic Router"]
author: "Showmik Bose"
---

**What is LLM routing?** It is a **classify-then-send** step: read the request, pick a destination, then call a model, a prompt, or a graph node. That destination might be a cheaper model, a specialist prompt, or a LangGraph branch — not an Ethernet hop. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “routing,” “LLM router,” or “Planning, Routing & RAG,” this is that fork. United States and Canada learners only (USD/CAD, Eastern time). Monk is **online only** — no US or Canadian campus. [Contact us for pricing](/contact).

Related: [what a ReAct agent is](/blog/2027-01-01-what-is-a-react-agent), [function calling](/blog/2026-12-20-what-is-function-calling-in-ai), [multi-agent systems](/blog/2026-12-17-what-is-a-multi-agent-system). This post is the **fork**, not the loop.

## What Is LLM Routing

[Anthropic](https://www.anthropic.com/engineering/building-effective-agents) (19 December 2024) defines **routing** as a workflow that **classifies an input and directs it to a specialized follow-up task**. Separate prompts can then be optimized without one giant instruction fighting itself. The same note also uses routing for **cost**: easy questions go to a smaller model; hard ones go to a more capable model.

An **LLM router** is the code that makes that choice. It is not the model that answers, and it is not a full [agent](/blog/2026-10-23-what-are-ai-agents-how-they-work). Label in, destination out.

A Maryland claims desk makes it concrete. “What’s the water-damage deductible on POL-4412?” should hit a **lookup** prompt plus a policy API. “File a new claim for last night’s flood” should hit a **write** path with a [human gate](/blog/2026-12-24-what-is-human-in-the-loop). One ReAct loop with every tool attached can do both — and is slower, costlier, and harder to [evaluate](/blog/2026-12-16-what-is-llm-evaluation). Routing splits the door.

Monk’s live [AI Agent Engineering](/courses/ai-agent-engineering) page lists **routing** under what you will learn, next to planning (ReAct), and names **Week 2 — Planning, Routing & RAG**.

## Model Routing vs Agent Routers

**Model routing** and an **agent router** are two answers to “where does this go?” Searchers type both; they are not the same object.

| Router | What it chooses | Typical input |
| --- | --- | --- |
| **Model routing** (LLM router) | Which **model** (and sometimes reasoning effort) answers | Query text, maybe tools / images |
| **Agent / intent router** | Which **node, prompt, or specialist** runs next | Query plus graph state |
| **Semantic router** | Which **named route** is closest in embedding space | Query vs example utterances |

**LLM model routing** is the cost/quality cluster (`llm router`, RouteLLM, Foundry, `openrouter/auto`). [Ong et al.](https://arxiv.org/abs/2406.18665) (arXiv:2406.18665, v4 23 February 2025) train a router that sends a query to a **strong** or **weak** model from preference data. They **report over 2× cost reduction** on public benchmarks **on those evals** — their result, not a 2027 SLA for your tickets.

[Microsoft Foundry’s model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) (updated 20 November 2026) is a **trained routing model**: it ranks eligible models, then **Balanced**, **Cost**, or **Quality** mode picks one. As of 18 November 2026 that page lists **45 models**. You pay a routing fee plus the selected model’s usage; this post does not restate that fee. [OpenRouter Auto](https://openrouter.ai/docs/guides/routing/auto-model-selection) (`openrouter/auto`) is a hosted cousin that also picks a **reasoning effort**. A gateway can *host* a router; it is not the definition.

An **agent router** is Anthropic’s classification workflow inside [LangGraph](/blog/2026-12-11-langchain-vs-langgraph): FAQ vs reservation, lookup vs write. It may still use one model.

## How LLM Routing Strategies Work

**LLM routing strategies** (and **techniques**) are how the cop decides. Real systems often stack a cheap rule in front of a smarter check.

1. **Rules / metadata.** Tenant, language, “this step is a file read,” PII flag. No extra model call. Blind to difficulty: a short prompt can still be a hard legal question.
2. **Classifier / learned router.** A small model scores “will the cheap model be good enough?” RouteLLM’s strong/weak setup is this family. Fast once trained; it **drifts** when tickets change.
3. **Semantic (embedding) routing.** Embed the query, compare it to example utterances, pick the nearest above a threshold. A query with **no** example still gets a nearest neighbor unless you allow “none.”
4. **LLM-as-router.** A model returns a label via [structured output](/blog/2026-12-28-what-is-structured-output-llm). Flexible; you pay an extra call on every request.
5. **Cascade.** Try cheap first, escalate if a **check** fails (invalid JSON). Every escalation pays **two** calls. The validator *is* the router: a weak check ships wrong answers cheaply.

[Anthropic](https://www.anthropic.com/engineering/building-effective-agents): start simple. If a Texas PTO question always hits the same three tools, a **workflow** with a router is enough. If the next tool depends on the last observation, put a [ReAct](/blog/2027-01-01-what-is-a-react-agent) loop **on that branch**.

## LangGraph Router and Semantic Router

**LangGraph router** is how most US and Canada job posts spell the lab. [LangChain’s workflows page](https://docs.langchain.com/oss/python/langgraph/workflows-agents) shows a router node emitting a structured label, then **`add_conditional_edges`** mapping that label to the next node. The [Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api): a **conditional edge** is a function on state that returns the **next node name** (or a list, or `Send` for fan-out). That *is* the **AI agent router pattern**.

Keep the router **small**. Two or three branches plus `fallback` beats a 12-way intent enum you never labeled. Ambiguous “do you have anything at seven?” (menu or reservation) needs an explicit **clarify** route. After the route, still trace it and score it ([evals](/blog/2026-12-16-what-is-llm-evaluation)).

**Semantic router** is the embedding sibling. [Aurelio’s Semantic Router](https://docs.aurelio.ai/docs/semantic-router/v1/get-started/quickstart) routes on **meaning, not keywords**. An `IndexedRouter` embeds example utterances and scores the query. With **no threshold**, the best route **always wins**. After `fit()` on held-out labels (including `None` for unmatched), a `confidence_threshold` can return `name=None`. Treat `None` as fallback.

Monk’s stack on [AI Agent Engineering](/courses/ai-agent-engineering) names **LangChain + LangGraph**. It does **not** name RouteLLM, Foundry, or Semantic Router as a week title. A single router node is also not a [multi-agent system](/blog/2026-12-17-what-is-a-multi-agent-system).

## LLM Routing vs Function Calling vs ReAct

**LLM routing vs function calling.** [Function calling](/blog/2026-12-20-what-is-function-calling-in-ai) encodes an Action (name + typed arguments). Routing **chooses the path** (or the model) *before* that handshake. A router may use structured output; that does not make routing “just another tool.”

**LLM routing vs ReAct.** ReAct **interleaves** thought, action, and observation until a cap. Routing **classifies once** (or once per graph step) and follows a named branch. You can route *into* a ReAct node. Do not replace a two-intent desk with an unbounded loop.

**LLM routing vs multi-agent.** If only the **front door** classifies, you still have a workflow. A supervisor that re-plans every turn is the [multi-agent](/blog/2026-12-17-what-is-a-multi-agent-system) post. [Agentic RAG](/blog/2026-12-23-what-is-agentic-rag) can sit on **one** branch without turning the router into a second retriever.

## A First Lab for Working Professionals in the US and Canada

You do not need a course titled “LLM routing.” You need two destinations you can name and a fallback you actually hit.

1. Pick a Texas handbook or Ontario FAQ with **two** user jobs — lookup (“what’s the deductible?”) vs write (“file a claim”). Write five example phrases per job, plus five that should match **neither**.
2. Start with **rules** if you already have a `ticket_type` field. Otherwise a **structured-output** router (one label + `fallback`) in a tiny LangGraph, or an **IndexedRouter** with a threshold so unmatched queries return `None`.
3. Log the route. Fail it on purpose (a mixed “what’s the deductible, and file it”). If the router guesses, add **clarify**, not a third specialist.
4. Only then split **models**: cheap model on lookup, stronger model on write. Measure both paths on a frozen set. Foundry’s own docs say to **compare the router with your current model on your prompts** before production traffic.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 4** is LangChain with tools; **Module 5** is Agentic AI. [AI Agent Engineering](/courses/ai-agent-engineering) **Week 2** is Planning, Routing & RAG. [Contact us for pricing](/contact).

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In January: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day): LangChain + LangGraph, and Google ADK. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is LLM routing?

A classify-then-send step: read the request, pick a **model, prompt, or graph node**, then run that path. [Anthropic](https://www.anthropic.com/engineering/building-effective-agents) calls that a routing workflow. It is not IP routing.

### What is an LLM router?

The component that makes the choice — rules, a small classifier, embeddings, or a hosted auto model such as [OpenRouter Auto](https://openrouter.ai/docs/guides/routing/auto-model-selection) or [Foundry’s model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router). The router is not the model that writes the answer.

### What is model routing vs an agent router?

**Model routing** picks *which LLM* answers (cheap vs capable). An **agent router** picks *which branch* runs (lookup vs write, FAQ vs booking). You can use both: route the intent, then pick a model on that branch.

### How do LLM routing strategies work?

Rules on metadata; a learned score (RouteLLM-style strong vs weak); embedding similarity to example routes; an LLM label; or a cheap-first cascade with a check. Stack a rule in front of a smarter step. Measure on *your* set.

### What is a LangGraph router / add_conditional_edges?

A node that writes a decision into state, then a **conditional edge** whose function returns the next node name. [LangGraph’s Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api) is that mechanism.

### What is a semantic router?

A router that embeds the query and scores it against example utterances per route. [Aurelio](https://docs.aurelio.ai/docs/semantic-router/v1/get-started/quickstart): without a threshold the nearest route always wins; after calibration, unmatched queries can return `None`.

### LLM routing vs function calling vs ReAct — what’s the difference?

Function calling encodes a tool request. ReAct loops thought → action → observation. Routing chooses the **path or model** so you are not attaching every tool to every greeting.

### Should a working professional in the US or Canada learn LLM routing?

Yes if you will ship more than one prompt or more than one model — after you can bind one function and read a trace. Monk’s path is weekends, Eastern time. [Contact us for pricing](/contact). More guides on the [blog](/blog).

## Treat routing as a named fork, not a slogan.

The useful unit is two destinations you can label, a fallback you hit on purpose, and a log of which path ran.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
