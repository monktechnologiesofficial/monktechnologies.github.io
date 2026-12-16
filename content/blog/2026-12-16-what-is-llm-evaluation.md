---
title: "What Is LLM Evaluation? Metrics, Judges, and Agent Evals"
slug: "2026-12-16-what-is-llm-evaluation"
description: "What is LLM evaluation? Metrics, LLM-as-a-judge, golden sets, and how to evaluate LLM agents for US/Canada learners. Contact us for pricing."
date: "2026-12-16"
tags: ["LLM Evaluation", "Evals", "AI Agents", "RAG", "LangSmith"]
author: "Showmik Bose"
---

**What is LLM evaluation?** It is a repeatable test of a language-model app: an input goes in, a **grader** scores the output (and, for agents, the trace) against written criteria. If you are in Maryland, Texas, Ontario, or Alberta and job posts name “evals” or LLM-as-a-judge next to LangGraph, this is that skill. For United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use), [deploy AI agents](/blog/2026-12-08-how-to-deploy-ai-agents-to-production). This post is the **scoring layer**.

## What Is LLM Evaluation (and Why a Demo Is Not an Eval)

[Anthropic’s “Demystifying evals for AI agents”](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) (**9 January 2026**) defines an eval as: give an AI an input, then apply grading logic. A **task** is one test case; a **trial** is one attempt (run more than once); a **grader** scores part of the work; a **transcript** is the tool-call record. The **outcome** is environment state — a refund row, not the sentence “your refund is processed.”

A demo is one lucky path. An eval is a set of paths you rerun after you change the model, prompt, or tool. That is not [classical overfitting](/blog/2026-11-02-what-is-overfitting-how-to-prevent-it) on a CSV, which still matters in [MLOps Fundamentals](/courses/mlops-fundamentals). LLM apps fail differently: a fluent paragraph that cites nothing, a wrong tool id, a loop that never writes the ticket. Monk is **online only** — no US or Canadian campus.

[Claude’s evaluation docs](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) order graders as **code** first, **LLM** when the judgment needs nuance, **human** when you are calibrating.

## LLM Evaluation Metrics: Code, Humans, and LLM-as-a-Judge

**LLM evaluation metrics** are not one leaderboard number. Match the check to the failure.

| Grader | Use it for | Weakness ([Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)) |
| --- | --- | --- |
| **Code** | Exact match, regex, tool fired, SQL row, unit tests | Brittle when many phrasings are valid |
| **LLM-as-a-judge** | Rubrics, tone, groundedness, pairwise preference | Non-deterministic; calibrate against humans |
| **Human** | Gold labels; spotting a bad rubric | Too slow for every pull request |

**What is LLM-as-a-judge?** A second model scores the first against a written rubric. [LangSmith](https://docs.langchain.com/langsmith/evaluation-concepts) splits **reference-based** (known answer) from **reference-free** (safety, format, tone). [Langfuse](https://langfuse.com/docs/evaluation/overview) says **calibrate** the judge on human labels. Claude’s [develop-tests page](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) wants a rubric two engineers would score the same way, **correct/incorrect** or **1–5**, and **reason, then score**. Reddit on trusting judges ([r/QualityAssurance](https://www.reddit.com/r/QualityAssurance/comments/1qfp9qd/trusting_your_llmasajudge/)) is opinion.

A first **golden dataset** can be `{"input": "What is our refund window?", "must_include": "30 days"}`. Code asserts the string. A judge fails invented policy. A human still labels a few “polite but wrong” rows.

## Golden Datasets, Offline Evals, and Online Evals

A **golden test set** is a frozen list of inputs and checks you rerun when anything changes. Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) page lists **golden test sets** and automated eval pipelines. [LangSmith’s concepts](https://docs.langchain.com/langsmith/evaluation-concepts) start at **5–10** hand-written examples per component — not thousands of synthetic rows.

[LangSmith Evaluation](https://docs.langchain.com/langsmith/evaluation) uses the split US/Canada job posts mean:

- **Offline** — curated dataset, before you ship. Benchmark, regress, unit-test a tool.
- **Online** — score **real traces** after deploy. Failing traces become new golden rows.

Anthropic also splits **capability** evals (hard tasks; low pass rate is expected) from **regression** evals (old tasks; near-perfect). One blended average can hide a broken refund behind a new feature.

OpenAI’s hosted **Evals API and dashboard shut down on 30 November 2026**. The [migrate page](https://platform.openai.com/docs/guides/evals) points remaining workflows at [Promptfoo](https://www.promptfoo.dev/docs/getting-started/). ChatGPT and the model APIs are not that dashboard.

## RAG Evaluation Metrics

**RAG evaluation** scores retrieval-augmented generation. For the architecture, see [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use). [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) (docs through **13 November 2026**) names the usual cluster:

- **Faithfulness** — claims in the answer supported by retrieved context
- **Context precision / recall** — right chunks, and enough of them
- **Response relevancy** — answered the question asked

[Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) is **0–1**: supported claims divided by claims in the response. A fluent lie missing from the chunks scores low. Ragas also lists **tool call accuracy** and **agent goal accuracy** — do not reuse a RAG score as “the agent booked the flight.”

First RAG before judges: [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program). [Contact us for pricing](/contact).

## How to Evaluate LLM Agents

**How to evaluate LLM agents** is not BLEU on the last message. [Agents](/blog/2026-10-23-what-are-ai-agents-how-they-work) call tools and change state. Anthropic grades the **transcript** and the **outcome**. r/LLMDevs threads ([March 2026](https://www.reddit.com/r/LLMDevs/comments/1ryzv71/how_are_you_actually_evaluating_agentic_systems/)) repeat that split — treat them as opinion.

First suite:

1. **Tool contract** — schema valid; required tools called (code).
2. **State** — ticket, email, or file actually written (outcome).
3. **Grounding** — no policy outside retrieved docs (judge or faithfulness).
4. **Budget** — log turns and tokens even if you do not fail the build yet.

[Hugging Face’s free Agents Course](https://huggingface.co/learn/agents-course) covers traces and judges in [Bonus Unit 2](https://huggingface.co/learn/agents-course/bonus-unit2/introduction). Monk’s six-week [AI Agent Engineering](/courses/ai-agent-engineering) cohort: **Week 3 — Memory, Reflection & Evals**, Langfuse, Langsmith, both agents **deployed by Week 4**. [Contact us for pricing](/contact).

## LLM Evaluation Frameworks

You do not need every **LLM evaluation framework**. You need stored cases, a runner, and traces you can open.

| Tool | Live docs | First-project fit |
| --- | --- | --- |
| **[LangSmith](https://docs.langchain.com/langsmith/evaluation)** | Offline + online, LLM-as-judge (**no credit card** to sign up) | LangChain/LangGraph (Monk lists Langsmith) |
| **[Langfuse](https://langfuse.com/docs/evaluation/overview)** | Traces, scores, datasets, CI | Already logging traces (Monk lists Langfuse) |
| **[Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/)** | Named RAG and agent metrics | Faithfulness / retrieval, not a host |
| **[Promptfoo](https://www.promptfoo.dev/docs/getting-started/)** | YAML evals in CI | After OpenAI Evals **shut down 30 Nov 2026** |

The framework stores the exam; it does not write the questions. If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn Evals

**LLM evals explained** for a working professional: weekends, a tiny set you rerun on Monday, and traces.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas, **5:00–7:00 AM MST** in Alberta. [Contact us for pricing](/contact).

Already calling an LLM? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is LLM evaluation?

A test: input in, grader out. [Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) uses that definition for agents. It is not a vibe check or accuracy on a CSV.

### What are LLM evaluation metrics (and which ones should I start with)?

Start with **code**: schema, required string, tool called, row written. Add **faithfulness** if you retrieve docs. Add a **rubric judge** only for qualities a regex cannot see. Names: Ragas [metrics](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/).

### What is LLM-as-a-judge, and can I trust it?

A second model scores a rubric. Trust it after agreement with **human** labels ([Langfuse](https://langfuse.com/docs/evaluation/overview), [LangSmith](https://docs.langchain.com/langsmith/evaluation-concepts)). Prefer binary or 1–5 plus reasoning.

### How do I evaluate LLM agents (not just a chatbot)?

Score the **trace** and the **outcome**: tools, arguments, side effects. Then put a golden set on the agent you [deploy](/blog/2026-12-08-how-to-deploy-ai-agents-to-production).

### How do I evaluate a RAG pipeline?

Measure retrieval (context precision/recall) and grounded answers (**faithfulness**). See Ragas [faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/). Architecture: [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).

### What is a golden dataset / golden test set?

A versioned list of inputs and checks you rerun on every prompt or model change. LangSmith starts with a **handful** of curated examples. [Contact us for pricing](/contact).

### Offline vs online evals — what’s the difference?

**Offline** runs on a dataset you own, before ship. **Online** scores live traces. [LangSmith](https://docs.langchain.com/langsmith/evaluation) is the split. Failing traces should become offline cases.

### Which LLM evaluation framework should a beginner use?

Stay in **Langfuse** or **LangSmith** if you already trace there. Add **Ragas** for RAG scores. Use **Promptfoo** for YAML in CI after OpenAI’s hosted Evals **shutdown on 30 November 2026** ([migrate guide](https://platform.openai.com/docs/guides/evals)).

### How should a working professional in the US or Canada learn evals?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas, Alberta, and the Pacific coast before you enroll. Pair a small golden set with the agent you ship. [Contact us for pricing](/contact). More on the [blog](/blog).

## Write the test, then change the prompt

**What is LLM evaluation** is not another dashboard. It is the exam you run so a prompt change in Maryland or a model bump in Alberta does not silently break refunds. Code first, a calibrated judge second, traces for agents, faithfulness for RAG.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), [MLOps & GenAI](/courses/mlops-genai), and [MLOps Fundamentals](/courses/mlops-fundamentals).
