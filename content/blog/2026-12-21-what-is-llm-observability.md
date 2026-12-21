---
title: "What Is LLM Observability? Tracing for AI Agents"
slug: "2026-12-21-what-is-llm-observability"
description: "What is LLM observability? Traces vs monitoring vs evals, Langfuse vs LangSmith, and how US/Canada learners add tracing. Contact us for pricing."
date: "2026-12-21"
tags: ["LLM Observability", "LLM Tracing", "AI Agents", "Langfuse", "LangSmith"]
author: "Showmik Bose"
---

**What is LLM observability?** It is the ability to reconstruct *one request* through a language-model app — the prompt, every model call, every [tool](/blog/2026-12-20-what-is-function-calling-in-ai), any retrieval, the tokens, the latency — so you can see *why* the answer looked like that. If you are in Maryland, Texas, Ontario, or Alberta and job posts name “observability,” “tracing,” Langfuse, or LangSmith next to LangGraph, this is that skill. For United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what LLM evaluation is](/blog/2026-12-16-what-is-llm-evaluation), [how to deploy AI agents](/blog/2026-12-08-how-to-deploy-ai-agents-to-production), [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work). Those cover scoring, the URL, and the loop. This post is **the telemetry**.

## What Is LLM Observability

[IBM](https://www.ibm.com/think/topics/llm-observability) defines **LLM observability** as collecting real-time data from an LLM model or app about behavior, performance, and output: **metrics, traces, and logs**. Same three signals as classical [MLOps](/blog/2026-10-25-what-is-mlops-why-it-matters), pointed at prompts and chains.

[Datadog](https://www.datadoghq.com/knowledge-center/llm-observability/) is why a 200 OK is not enough: outputs are non-deterministic, and failures often surface as a *wrong* paragraph. [Langfuse](https://langfuse.com/faq/all/llm-observability) adds nested agentic calls and users whose intent you never unit-tested.

Monk is **online only** — no US or Canadian campus. Your lab is a laptop, one traced request, and a dashboard you can screenshot.

## LLM Observability vs Monitoring vs Evaluation

**LLM observability vs monitoring** is a question Google Suggest actually returns. [Honeycomb](https://www.honeycomb.io/resources/getting-started/what-is-llm-observability) splits them:

| Practice | Question it answers | Typical data |
| --- | --- | --- |
| **LLM monitoring** | Is something wrong *right now*? | Latency, error rate, token spend, a quality score over a window |
| **LLM observability** | *Why* did *this* request do that? | One **trace**: messages, tool args, retrieved chunks, tokens per span |
| **[LLM evaluation](/blog/2026-12-16-what-is-llm-evaluation)** | Was the answer (or the side effect) *right*? | A grader on a golden set (offline) or on sampled live traces (online) |

[Braintrust](https://www.braintrust.dev/articles/llm-monitoring-vs-observability) uses the same split. Monitoring pages you. Observability is opening the trace. Evals attach a criterion the trace does not have — “refund owed,” “cited the policy.”

[Langfuse](https://langfuse.com/docs/observability/overview): observability is traces + metrics + logs; **tracing** is the technique that preserves cause and effect. A dashboard without a trace is a vibe. A trace without an eval is a diary.

## LLM Tracing: Traces, Spans, and Sessions

**What is LLM tracing?** [Langfuse](https://langfuse.com/docs/observability/overview) calls it application tracing: one request’s prompt, response, tokens, latency, tools, and retrieval. [LangSmith](https://docs.langchain.com/langsmith/observability): traces are the record of what your agents did. The names differ; the tree does not.

| LangSmith ([concepts](https://docs.langchain.com/langsmith/observability-concepts)) | Langfuse ([data model](https://langfuse.com/docs/observability/data-model)) | OpenTelemetry |
| --- | --- | --- |
| **Run** (think: a span) | **Observation** (span, generation, tool, event) | **Span** |
| **Trace** — all runs for one operation | **Trace** — observations sharing a `trace_id` | **Trace** |
| **Thread** — traces in a multi-turn session | **Session** — traces in one conversation | Conversation id (when set) |
| **Trajectory** — flattened messages | Chat view over the same tree | Content attributes (opt-in) |

LangSmith caps a trace at **25,000 runs**. OpenTelemetry’s [GenAI conventions](https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/) use `gen_ai.operation.name` values such as `chat`, `execute_tool`, `invoke_agent`, and `retrieval`. The [14 May 2026 walkthrough](https://opentelemetry.io/blog/2026/genai-observability/) records model name, input/output tokens, and finish reasons. Prompt *content* is **opt-in** — metadata is the default because prompts can hold PII.

A first US/Canada portfolio trace: one question, one retrieve (or none), one model call, one tool, one answer. If you cannot open that tree, you have `print()`, not observability.

## LLM Observability Metrics (and What to Put on a Dashboard)

**LLM observability metrics** are not a leaderboard. IBM groups system (latency, throughput, error rate), resource (tokens — the bill), and behavior (correctness, which is an *eval* on the trace). Start with four numbers you can explain in an interview:

1. **Latency** per span — model, vector lookup, or retry?
2. **Input and output tokens** per model (`gen_ai.usage.*` on OTel spans).
3. **Cost in USD** (CAD is a conversion, not a second meter) per trace and per model.
4. **Error / parse / tool-fail rate** — plus, once you have [evals](/blog/2026-12-16-what-is-llm-evaluation), a pass rate on sampled traces.

Do not invent a “healthy” percentile. Set the alert after a week of *your* traffic. [Langfuse](https://langfuse.com/faq/all/llm-observability) documents alerts on scores; [LangSmith](https://docs.langchain.com/langsmith/observability) documents dashboards. Pick one host and open it.

## Langfuse vs LangSmith (and OpenTelemetry)

**Langfuse vs LangSmith** is the comparison Google Suggest returns. Treat Reddit bake-offs as opinion. Live docs are enough for a first choice:

| Tool | What the live docs emphasize | First-project fit |
| --- | --- | --- |
| **[LangSmith](https://docs.langchain.com/langsmith/observability)** | Traces, datasets, monitoring; **no credit card** to sign up | Already on LangChain / LangGraph (Monk lists **Langsmith**) |
| **[Langfuse](https://langfuse.com/docs/observability/overview)** | Open-source LLM tracing; [OTel SDKs](https://langfuse.com/docs/observability/sdk/overview); self-host if you need it | Monk lists **Langfuse** dashboards; framework-agnostic |
| **[OpenTelemetry GenAI](https://opentelemetry.io/blog/2026/genai-observability/)** | Shared span names and token attributes; content opt-in | The wire format; not a product UI |
| **[Arize Phoenix](https://arize.com/docs/phoenix/tracing/llm-traces)** | Traces over OTLP; tokens, retrieval, tools | Open-source OTel option if Suggest sent you “phoenix” |

Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) page lists **both**: Langfuse dashboards (logs, traces, latency, cost) and Langsmith on the stack. You do not need two vendors on weekend one. Instrument one agent. [Contact us for pricing](/contact). Do not quote vendor *plan* prices here — check each live billing page. Never paste customer PII into a shared project.

## How to Add Tracing to an AI Agent

**LangSmith tracing setup** (LangChain path), from the live [quickstart](https://docs.langchain.com/langsmith/observability-quickstart):

1. Sign up at smith.langchain.com. Create an API key.
2. Export `LANGSMITH_TRACING=true` and `LANGSMITH_API_KEY`. Follow the current quickstart for agent id / environment if the UI asks for them. Regional accounts also set `LANGSMITH_ENDPOINT` (the docs give the EU host as an example).
3. Wrap the provider client (`wrap_openai` / `wrap_anthropic` / `wrap_gemini`) so every model call is a nested span.
4. Mark your pipeline with `@traceable` and tools with `@traceable(run_type="tool")`.
5. Open the trace. You should see the outer function, the tool, and the model — not a single blob.

**Langfuse / OpenTelemetry path:** send OTLP or use the [Langfuse SDK](https://langfuse.com/docs/observability/sdk/overview). An OTel span becomes an observation; a **generation** is the LLM-shaped span (model, tokens, cost). Short-lived scripts must `flush()`. The SDK is asynchronous, so tracing should not sit on user-facing latency.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program) is the on-ramp: evaluate outputs, then trace the agent loop. [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn This

The useful unit is **one traced agent**, not a catalog of vendors.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [MLOps Fundamentals](/courses/mlops-fundamentals) is the shipping half (classical monitoring); GenAI is prompting → RAG → LangChain. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). Observability is listed **from day one**; **Week 4** ships the full observability stack with both projects **deployed**. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is LLM observability?

Telemetry for a language-model app: traces, metrics, and logs so you can explain one request. [IBM](https://www.ibm.com/think/topics/llm-observability) and [Datadog](https://www.datadoghq.com/knowledge-center/llm-observability/) both start there. It is not a second chatbot.

### What is the difference between LLM observability and LLM monitoring?

Monitoring is the known-symptom dashboard (latency, errors, spend). Observability is opening *this* trace to see which span failed. [Honeycomb](https://www.honeycomb.io/resources/getting-started/what-is-llm-observability). You want both.

### How is LLM observability different from LLM evaluation?

A trace records what happened. An eval scores whether it was acceptable. Online evals run on sampled traces; failing traces become offline cases. Details: [what is LLM evaluation](/blog/2026-12-16-what-is-llm-evaluation).

### What is LLM tracing (trace vs span vs session)?

A **trace** is one request. A **span** / **run** / **observation** is one step (model, tool, retrieve). A **session** / **thread** groups turns. [LangSmith concepts](https://docs.langchain.com/langsmith/observability-concepts), [Langfuse data model](https://langfuse.com/docs/observability/data-model).

### What LLM observability metrics should I track first?

Latency per span, input/output tokens, USD cost per model, tool/parse errors. Add a quality score only after you have a tiny [eval](/blog/2026-12-16-what-is-llm-evaluation) set.

### Langfuse vs LangSmith — which should I start with?

If the agent is already LangChain/LangGraph, LangSmith’s env-var path is the shortest. If you want OpenTelemetry and an open-source host, start with Langfuse. Monk’s course page lists **both**. [Contact us for pricing](/contact).

### What is OpenTelemetry for LLMs?

Shared span names and attributes (`gen_ai.*`) so a Phoenix, Langfuse, or other OTLP backend can show the same tree. Content capture is opt-in. [OTel GenAI post](https://opentelemetry.io/blog/2026/genai-observability/).

### How do I add tracing to a LangChain or LangGraph agent?

`LANGSMITH_TRACING=true`, API key, wrap the client, `@traceable` on the pipeline and tools. [Quickstart](https://docs.langchain.com/langsmith/observability-quickstart). Then [deploy a URL](/blog/2026-12-08-how-to-deploy-ai-agents-to-production).

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas and Alberta (ABT, UTC−6) before you enroll. Then trace both projects in [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## Open the trace. Then change the prompt.

**What is LLM observability** is not a vendor logo. It is a tree you can defend for a Maryland refund flow or an Alberta support agent: spans, tokens, a cost line, and an eval on the failures. Start with one `@traceable` function or one OTel export. Leave scoring to [evals](/blog/2026-12-16-what-is-llm-evaluation). Leave the URL to [deploy](/blog/2026-12-08-how-to-deploy-ai-agents-to-production).

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), [MLOps & GenAI](/courses/mlops-genai), and [MLOps Fundamentals](/courses/mlops-fundamentals).
