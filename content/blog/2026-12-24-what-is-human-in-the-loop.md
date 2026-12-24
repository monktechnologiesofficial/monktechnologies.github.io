---
title: "What Is Human in the Loop (HITL) for AI Agents?"
slug: "2026-12-24-what-is-human-in-the-loop"
description: "What is human in the loop (HITL)? vs on-the-loop, LangGraph interrupt, and a first lab for US/Canada learners. Contact us for pricing."
date: "2026-12-24"
tags: ["Human in the Loop", "HITL", "AI Agents", "LangGraph", "AI Governance"]
author: "Showmik Bose"
---

**What is human in the loop (HITL)?** It is a design where a **person must act before the loop closes** — label, correct, approve, edit, or refuse. For AI agents, that usually means **pausing a tool** (send email, refund) until a reviewer decides. If you are in Maryland, Texas, Ontario, or Alberta and job posts name HITL or LangGraph interrupts, this is that gate. United States and Canada learners only (USD/CAD, Eastern time). [Contact us for pricing](/contact).

Related: [LLM guardrails](/blog/2026-12-22-what-are-llm-guardrails), [function calling](/blog/2026-12-20-what-is-function-calling-in-ai), [AI agent memory](/blog/2026-12-19-what-is-ai-agent-memory). Those cover automated rails, the JSON Schema loop, and the checkpointer that *stores* a pause. This post is **the human decision**.

## What Is Human in the Loop

[IBM](https://www.ibm.com/think/topics/human-in-the-loop) defines **human-in-the-loop** as a process where a human **participates in the operation, supervision, or decision-making** of an automated system. [Stanford HAI](https://hai.stanford.edu/ai-definitions/what-is-human-in-the-loop): humans guide, correct errors, or make **final decisions**. [Google Cloud](https://cloud.google.com/discover/human-in-the-loop) still uses the older ML sense: label data, score models, or give training feedback (active learning, [RLHF](https://www.ibm.com/think/topics/human-in-the-loop)).

For **agentic AI**, LangChain’s [HITL overview](https://docs.langchain.com/oss/python/concepts/human-in-the-loop) is narrower: the agent **pauses before a tool runs** so a person can approve, edit arguments, reject, or answer in place of the tool. Use it for actions that are hard to undo — delete a record, send mail, write a file.

Monk is **online only** — no US or Canadian campus. Your lab is a laptop, one write tool, and a person who can say no.

## Human in the Loop vs Human on the Loop

**Human in the loop vs human on the loop** (also **HITL vs HOTL**, **vs human out of the loop**) is the comparison Google Suggest returns. [AWS](https://aws.amazon.com/what-is/human-in-the-loop/) splits three control models:

| Model | What the human does | Typical fit |
| --- | --- | --- |
| **Human in the loop (HITL)** | Reviews **before** the action runs; the loop does not close without them | Refunds, emails, clinical or credit-adjacent writes |
| **Human on the loop (HOTL)** | The system runs; a person **monitors** and can intervene | High-volume chat; low-risk lookups |
| **Human in command / out of the loop** | Full autonomy, or a human who can **shut the system down** | Read-only tools; robotics kill-switch (AWS’s “human in command”) |

[NIST’s AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf) does not use the HITL acronym. It does say [human-AI configurations](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/) span fully autonomous to fully manual, and that some systems **require human oversight**. Pick HITL when the write is **irreversible**. Pick HOTL when you can watch traces ([LLM observability](/blog/2026-12-21-what-is-llm-observability)) and roll back.

IBM’s [June 2026 note](https://www.ibm.com/think/insights/liability-laundering-problem-human-in-the-loop-not-governance-strategy): a click nobody can explain is **liability laundering**, not a loop. Write down what the reviewer can change.

## How Human in the Loop Works for AI Agents

LangChain’s [decision table](https://docs.langchain.com/oss/python/concepts/human-in-the-loop) is the whole pattern:

| Decision | What it does | Example |
| --- | --- | --- |
| **Approve** | Run the tool as proposed | Send the draft email |
| **Edit** | Change arguments, then run | Swap the recipient |
| **Reject** | Skip the tool; send feedback back to the model | Deny a file delete |
| **Respond** | Return a human message as a **synthetic tool result** | Answer an `ask_user` tool |

The runtime must **persist** the pause. That is the [checkpointer](/blog/2026-12-19-what-is-ai-agent-memory): same `thread_id`, durable state, resume later — even after the process dies. [OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) wants a human on **privileged** operations; a prompt that says “wait for permission” is not that. Guardrails **block** automatically ([LLM guardrails](/blog/2026-12-22-what-are-llm-guardrails)); HITL **waits**.

Google ADK’s [action confirmations](https://adk.dev/tools-custom/confirmation/) are the same idea on Monk’s second project stack: `require_confirmation` or `request_confirmation()` pauses until the app sends yes/no back.

## How to Add HITL in LangGraph

Keep the first lab inside LangGraph’s [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) doc. If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).

1. **Compile with a checkpointer** and a stable `thread_id`. Without persistence, resume restarts from scratch — the r/LangGraph gotcha.
2. **Gate one write.** `send_email` or `issue_refund`. Leave `search` ungated.
3. **Call `interrupt()`** (or LangChain `HumanInTheLoopMiddleware`). The payload must be JSON-serializable. Show tool name and arguments — not a yes/no with no context.
4. **Resume with `Command(resume=...)`** on the **same** `thread_id`. That value becomes the return of `interrupt()`.
5. **Put side effects after the interrupt.** LangGraph **restarts the node from the beginning** on resume, so code *before* `interrupt()` runs again. Make the send idempotent.
6. **Timeout is not “proceed.”** No human ≠ approved. Then [eval](/blog/2026-12-16-what-is-llm-evaluation) a write that must pause and a read that must not. [Deploy a URL](/blog/2026-12-08-how-to-deploy-ai-agents-to-production).

[LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph): `create_agent` plus middleware is enough for tool approval; open the StateGraph for a named approval node. [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program): **Module 5 Agentic AI**. [Contact us for pricing](/contact).

## HITL vs Guardrails vs Evaluation

**HITL vs LLM guardrails** is the split Dec 22 readers still search.

| Practice | Question it answers | When it runs |
| --- | --- | --- |
| **[Guardrails](/blog/2026-12-22-what-are-llm-guardrails)** | May *this* request proceed, automatically? | Before/during/after the model call |
| **HITL** | May *this write* proceed, according to a **named person**? | After the model proposes a tool, before it executes |
| **[Evaluation](/blog/2026-12-16-what-is-llm-evaluation)** | How good was a run or a set? | Offline or sampled after the fact |
| **[Observability](/blog/2026-12-21-what-is-llm-observability)** | What did the agent actually do? | Always; traces the pause and the resume |

You want all four. A classifier is not a reviewer.

## How Working Professionals in the US and Canada Learn This

The useful unit is **one write that waited**.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [MLOps Fundamentals](/courses/mlops-fundamentals) is the shipping half; GenAI is prompting → RAG → LangChain. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). **Week 4 — Multi-Agent, HITL & Production**; both projects **deployed**. LangGraph project: HITL checkpoints. Google ADK project: escalate when uncertain. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is human in the loop (HITL)?

A design where a **person must participate** — label, correct, approve, or refuse — before the automated loop finishes. [IBM](https://www.ibm.com/think/topics/human-in-the-loop). For agents, that is usually a **pause before a tool**. [LangChain](https://docs.langchain.com/oss/python/concepts/human-in-the-loop).

### What is the difference between human in the loop and human on the loop?

**HITL:** the action waits for a human. **HOTL:** the system runs; a human **watches** and can step in. [AWS](https://aws.amazon.com/what-is/human-in-the-loop/). Human-out-of-the-loop is full autonomy; AWS’s third model, human in command, adds a shutdown path.

### How does human in the loop work for AI agents?

The model proposes a tool. Policy says this tool needs review. The runtime **interrupts**, saves state, shows the call to a reviewer, then resumes with approve / edit / reject / respond.

### How do I add HITL in LangGraph?

A checkpointer, a `thread_id`, `interrupt()` (or middleware), then `Command(resume=...)` on the same thread. The [interrupt docs](https://docs.langchain.com/oss/python/langgraph/interrupts): the node **restarts from the top**, so keep the real side effect after the pause.

### How is HITL different from LLM guardrails and evaluation?

Guardrails **block or rewrite automatically**. HITL **waits for a person**. Evaluation **scores** later. You still [trace](/blog/2026-12-21-what-is-llm-observability) which path ran.

### When should I use HITL instead of letting the agent run?

When the tool is **hard to undo**, high-impact, or [OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) would call it privileged. Do not pause every search. Do pause refunds and outbound mail.

### Is a human click enough for AI governance?

No. [IBM](https://www.ibm.com/think/insights/liability-laundering-problem-human-in-the-loop-not-governance-strategy) (17 June 2026): if the reviewer cannot change the decision, it is not a loop. Write the authority, the timeout (no click ≠ proceed), and measure overrides — not headcount.

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas and Alberta (ABT, UTC−6). Then ship HITL in [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## Pause the write. Then name who can unpause it.

**What is human in the loop** is not a checkbox on a slide. It is a gate a Maryland refund bot or an Alberta support agent can defend: persist the pause, show the tool call, take a real decision, and never treat silence as yes.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), [MLOps & GenAI](/courses/mlops-genai), and [MLOps Fundamentals](/courses/mlops-fundamentals).
