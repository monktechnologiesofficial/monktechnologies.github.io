---
title: "What Is a ReAct Agent? Reason-and-Act Prompting Explained"
slug: "2027-01-01-what-is-a-react-agent"
description: "What is a ReAct agent? Reason-and-act prompting (thought, action, observation) for US/Canada learners. Contact us for pricing."
date: "2027-01-01"
tags: ["ReAct", "AI Agents", "Prompt Engineering", "LangGraph", "LangChain"]
author: "Showmik Bose"
---

**What is a ReAct agent?** It is an LLM that **reasons and acts in a loop**: a short thought, a tool call, an observation, then the next thought — until it answers or hits a step cap. The name is **ReAct (Reason + Act)**, not the JavaScript UI library. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “ReAct,” `create_react_agent`, or “planning (ReAct),” this is that loop. United States and Canada learners only (USD/CAD, Eastern time). Monk is **online only** — no US or Canadian campus. [Contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [function calling](/blog/2026-12-20-what-is-function-calling-in-ai), [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph). This post is the **planning pattern**.

## What Is a ReAct Agent

[Yao, Zhao, Yu, Du, Shafran, Narasimhan, and Cao](https://arxiv.org/abs/2210.03629) (arXiv:2210.03629, October 2022) introduced **ReAct** as prompting an LLM to generate **reasoning traces and task-specific actions in an interleaved manner**. Thoughts help the model track a plan and handle exceptions. Actions let it talk to a knowledge base or environment instead of guessing from weights alone.

[IBM](https://www.ibm.com/think/topics/react-agent) (18 March 2025) uses the same definition in product language: a **ReAct agent** combines [chain-of-thought](https://arxiv.org/abs/2201.11903) with **external tool use**. The formal pattern is **thought → action → observation**, then another thought. That is **ReAct prompting** when you write it into the system prompt, and a **ReAct agent** when your application actually runs the action and feeds the result back.

A Maryland claims desk makes it concrete. “What’s the water-damage deductible on POL-4412?” is one lookup — [function calling](/blog/2026-12-20-what-is-function-calling-in-ai) plus a policy API. “Was this claim filed after the waiting period, and did we already pay a similar one last year?” needs a *sequence*: policy, then claim date, then prior claims. Each observation changes the next thought. That sequence is a ReAct agent. After the loop you still want a [human gate](/blog/2026-12-24-what-is-human-in-the-loop) on writes and [evals](/blog/2026-12-16-what-is-llm-evaluation) on a fixed set.

Monk’s live [AI Agent Engineering](/courses/ai-agent-engineering) page lists **planning (ReAct)** under what you will learn and **ReAct planning** in **Week 2**.

## How Does the ReAct Agent Loop Work

**ReAct agent architecture** is a loop, not a one-shot plan. [The Prompt Engineering Guide](https://www.promptingguide.ai/techniques/react) walks the original format: **Thought**, **Action** (and Action Input), **Observation**, repeat, then **Final Answer**. [LangChain’s agents page](https://docs.langchain.com/oss/python/langchain/agents) says the same thing in 2027 vocabulary: an agent is a **model calling tools in a loop until a task is complete**.

The moving parts repeat:

1. **Thought** — a verbal scratchpad: what is still unknown, which tool might help, whether the last observation was enough. This is chain-of-thought *inside* the loop, not instead of tools.
2. **Action** — originally a parsed string (`Search[Colorado orogeny]` in the paper). In production it is almost always a **native tool call** ([function calling](/blog/2026-12-20-what-is-function-calling-in-ai)): a named function plus typed arguments that **your code** executes.
3. **Observation** — the tool result, appended to the transcript. The model does not see the real world except through this string.
4. **Stop** — no more tool calls, or you hit a **step cap**. [IBM](https://www.ibm.com/think/topics/react-agent) and [Anthropic](https://www.anthropic.com/engineering/building-effective-agents) both treat a maximum number of iterations as a real control, not an afterthought. Without it, a bad observation can loop until the bill does.

[Anthropic](https://www.anthropic.com/engineering/building-effective-agents) (19 December 2024): a **workflow** is a predefined path; an **agent** is the model directing its own tool use. ReAct is the second shape. If a Texas PTO question always hits the same three steps, a workflow is cheaper. If the next tool depends on the last result, you want the loop.

The paper’s warning still holds: ReAct **depends on what it retrieves**. A useless search derails the next thought. Cap the hops. Log every call. Treat tool output as untrusted ([guardrails](/blog/2026-12-22-what-are-llm-guardrails)).

## ReAct Prompting vs Chain of Thought

**ReAct vs chain of thought** is the comparison Google Suggest returns. They are not two names for “think step by step.”

| Pattern | What the model emits | What it cannot do alone |
| --- | --- | --- |
| **Chain-of-thought (CoT)** | Intermediate reasons, then an answer | Look anything up; [Wei et al.](https://arxiv.org/abs/2201.11903) is reason-only |
| **Act-only** | Tool names / actions, no thoughts | Recover when a tool result is empty or surprising |
| **ReAct** | Thoughts *and* actions, interleaved | Nothing magical — a bad tool still poisons the next thought |

Yao et al. ran ReAct on HotpotQA and FEVER (Wikipedia API) and on ALFWorld and WebShop. On the two decision-making benchmarks they **report** absolute success-rate lifts of 34% and 10% over imitation and reinforcement-learning methods **on those evals** — [their 2022 result](https://arxiv.org/abs/2210.03629), not a 2027 SLA. The Prompting Guide’s reading: CoT hallucinates facts; ReAct is less flexible when the format is rigid; the **best mix in that study** was ReAct plus CoT.

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 2** teaches Chain-of-Thought. ReAct is what you add when the next sentence needs a tool. Do not skip CoT and jump to a six-tool graph.

## ReAct Agent in LangChain and LangGraph

**ReAct agent LangChain** and **ReAct agent LangGraph** are how most US and Canada job posts spell the lab. Older notebooks import `create_react_agent` from `langgraph.prebuilt`. [LangGraph v1](https://docs.langchain.com/oss/python/migrate/langgraph-v1) deprecates that name in favor of **`langchain.agents.create_agent`**, which still runs on LangGraph and adds middleware.

The factory is a **two-node graph**: model node and tools node. If the last AI message has `tool_calls`, run tools and loop; otherwise end. That *is* ReAct with native function calling instead of parsing `Action: Search[...]`. [LangChain](https://docs.langchain.com/oss/python/langchain/agents) calls the wrapper a **harness** (prompt, tools, middleware).

Weekend one does not need the factory. Watch one thought, one tool, one observation in a trace. Monk’s stack names **LangChain + LangGraph** on [AI Agent Engineering](/courses/ai-agent-engineering); it does **not** name `create_react_agent` as a week title. A single ReAct loop is also not a [multi-agent system](/blog/2026-12-17-what-is-a-multi-agent-system). Week 4’s planner / executor / reviewer is a later split.

## ReAct vs Function Calling vs Plan-and-Execute

**ReAct vs function calling.** [IBM](https://www.ibm.com/think/topics/react-agent) treats function calling as a *structured* way to emit the Action, not a competing religion. The paper used text (`Thought:` / `Action:` / `Action Input:`). In 2027, ship **native tool calling**: typed request, your app runs it, observation goes back. Keep the *loop*; change how the Action is encoded.

**ReAct vs plan-and-execute.** ReAct chooses the **next** action after each observation. Plan-and-execute writes a list first. Use a plan when the path is stable (retrieve, summarize, email). Use ReAct when the second tool depends on the first result. [Agentic RAG](/blog/2026-12-23-what-is-agentic-rag) is ReAct with a retriever as one tool — the index did not become an agent.

Do not start with five tools and a supervisor. [Anthropic](https://www.anthropic.com/engineering/building-effective-agents): add a loop only when a single call plus retrieval is not enough.

## A First Lab for Working Professionals in the US and Canada

You do not need a course titled “ReAct.” You need one tool you can breakpoint and a step limit you enforce.

1. Pick a lookup a Texas handbook or Ontario FAQ already answers — order status, PTO, a public API. One function, JSON Schema, timeout.
2. Bind that tool. Print the **thought** and the **tool call**. Run the function. Send the **observation** back. Stop at **five** steps.
3. Fail the tool on purpose (empty result, 404). If the next thought invents a status, add a rule, not a second agent.
4. Only then add a second tool, or wrap the retriever as a tool ([agentic RAG](/blog/2026-12-23-what-is-agentic-rag)). Trace it (Langsmith is on the live stack). Put a URL on it.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) **Module 2** is Chain-of-Thought; **Module 4** LangChain with tools; **Module 5** Agentic AI. [AI Agent Engineering](/courses/ai-agent-engineering) **Week 2** is Planning, Routing & RAG — ReAct planning plus ingest / chunk / index / retrieve. [Contact us for pricing](/contact).

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In January: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day): LangChain + LangGraph, and Google ADK. The live page does **not** print a start clock. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is a ReAct agent?

An LLM that interleaves **thoughts** with **actions**, then reads the **observation**, until it answers or hits a step cap. [Yao et al.](https://arxiv.org/abs/2210.03629) named the pattern ReAct (Reason + Act). It is not React.js.

### What is ReAct prompting?

Instructions (and often few-shot traces) that force **Thought / Action / Observation** instead of a single answer. [IBM](https://www.ibm.com/think/topics/react-agent) and the [Prompt Engineering Guide](https://www.promptingguide.ai/techniques/react) document that format. The application still has to *run* the action.

### How does the ReAct agent loop work?

Think, call a tool, append the result, think again. [LangChain](https://docs.langchain.com/oss/python/langchain/agents): a model calling tools in a loop. End when there are no tool calls, or when you hit the iteration limit.

### ReAct vs chain of thought — what’s the difference?

CoT reasons in the weights only. ReAct reasons *and* acts. The paper’s knowledge tasks use a Wikipedia API so the model can look up facts CoT would otherwise invent.

### What is create_react_agent in LangGraph?

A prebuilt two-node agent (model + tools). [LangGraph v1](https://docs.langchain.com/oss/python/migrate/langgraph-v1) deprecates it in favor of `langchain.agents.create_agent`. Same loop; newer import.

### ReAct vs function calling — what’s the difference?

Function calling is how the **Action** is encoded (a typed tool request). ReAct is the **loop** that decides *whether* to act again after the observation. Use native tool calling inside ReAct; do not parse `Action: Search[...]` in production.

### ReAct vs plan-and-execute — when to use which?

ReAct picks the next step after each observation. Plan-and-execute writes the list first. Use a plan when the path is stable; use ReAct when the second tool depends on the first result.

### Should a working professional in the US or Canada learn ReAct?

Yes if you will ship tool-using agents — after you can bind one function and read a trace. Monk’s path is weekends, Eastern time. [Contact us for pricing](/contact). More guides on the [blog](/blog).

## Treat ReAct as a loop with a cap, not a slogan.

The useful unit is one thought you can read, one tool you can breakpoint, and a stop condition you actually enforce.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
