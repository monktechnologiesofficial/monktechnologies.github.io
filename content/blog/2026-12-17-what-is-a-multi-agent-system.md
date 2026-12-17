---
title: "What Is a Multi-Agent System in AI? When to Split Agents"
slug: "2026-12-17-what-is-a-multi-agent-system"
description: "What is a multi-agent system in AI? Orchestrators, supervisors, vs a single agent, and when US/Canada learners should split work. Contact us for pricing."
date: "2026-12-17"
tags: ["Multi-Agent Systems", "AI Agents", "LangGraph", "Orchestration", "Google ADK"]
author: "Showmik Bose"
---

**What is a multi-agent system?** It is several AI agents that share a goal but **not** one conversation: each agent has its own role, tools, and usually its own context window, and code (an orchestrator, a graph, or a supervisor loop) decides who runs next. If you are in Maryland, Texas, Ontario, or Alberta and job posts name “multi-agent,” “supervisor,” or planner/executor/reviewer next to LangGraph, this is that architecture. For United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [agentic AI vs generative AI](/blog/2026-12-09-agentic-ai-vs-generative-ai), [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph). Those cover one agent, course order, and the runtime. This post is the **team**.

## What Is a Multi-Agent System in AI

[Anthropic’s 2026 explainer](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them) defines a **multi-agent system** as multiple LLM instances with **separate conversation contexts**, coordinated through code. A lead agent (sometimes called an **orchestrator**) breaks work into subtasks; a **subagent** runs in a clean window and returns a distilled result. [Google Cloud](https://cloud.google.com/discover/what-is-a-multi-agent-system) uses the broader research term **MAS**: autonomous agents in a shared environment that collaborate, coordinate, or compete.

Two things that are *not* a multi-agent system:

- **One model, one chat.** ChatGPT (or any single assistant) answering you is one agent, even if it calls tools. Extra tools do not create extra agents.
- **One agent calling another agent once as a tool, then stopping.** [IBM](https://www.ibm.com/think/topics/multiagent-system) treats that as still a single-agent loop: the second agent is environment, not a teammate with its own goals and memory.

[NVIDIA’s glossary](https://www.nvidia.com/en-us/glossary/multi-agent-systems/) adds the practical bits job posts mean: each agent can have its own **instructions, tools, memory, and permissions**. Monk is **online only** — no US or Canadian campus. Your lab is a laptop and two processes you can trace.

## Multi-Agent vs Single Agent

**Multi-agent vs single agent** is a coordination choice, not an IQ upgrade.

| | Single agent | Multi-agent system |
| --- | --- | --- |
| Context | One window holds the whole job | Subagents get isolated windows; the lead keeps a summary |
| Tools | One prompt sees every tool | Each role sees a small tool set |
| Parallel work | Sequential unless you thread tools yourself | Independent slices can run at once |
| Failure mode | One confused trace | Handoffs drop detail; agents duplicate search |
| Cost | Fewer model calls | [Anthropic](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them): often **3–10×** the tokens of a single agent for the same task |

[Microsoft’s agent-orchestration guide](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) (updated **12 February 2026**) still treats a **single agent** as the usual enterprise default. Split when one prompt, one tool list, or one security boundary cannot hold the job.

A **key advantage of multi-agent systems** is not “smarter answers.” It is **capacity**: more context isolation, more parallel search, and roles that would fight inside one system prompt. Anthropic’s [Research write-up](https://www.anthropic.com/engineering/multi-agent-research-system) (**13 June 2025**) is the published example people cite: a lead Claude Opus 4 plus Sonnet 4 subagents **outperformed single-agent Opus 4 by 90.2%** on *their internal research eval* (breadth-first questions, not coding). The same post says agents use about **4×** the tokens of chat, and multi-agent systems about **15×**. That is a vendor’s own lab, not a promise for your refund bot.

## Multi-Agent Orchestration: Supervisor, Handoffs, and Router

**Multi-agent orchestration** is how work is assigned and merged. [NVIDIA](https://www.nvidia.com/en-us/glossary/multi-agent-systems/) names centralized, decentralized, federated, and hierarchical layouts. For a first project, only the **centralized** pattern matters.

[LangChain’s multi-agent docs](https://docs.langchain.com/oss/python/langchain/multi-agent) list the patterns US/Canada learners actually search:

| Pattern | What happens | First-project fit |
| --- | --- | --- |
| **Subagents** (supervisor) | A main agent calls specialists **as tools**; results come back to the lead | Default. Matches “orchestrator agent” |
| **Handoffs** | Control *moves* to another agent, which may talk to the user | Support flows with a specialist takeover |
| **Router** | One classification step dispatches; little ongoing state | “Is this billing or tech?” then stop |
| **Skills** | Still **one** agent; load extra prompts/knowledge on demand | Try this *before* you add agents |
| **Custom workflow** | You draw the graph in LangGraph | Planner → executor → reviewer on a fixed path |

A **supervisor** is not a router. [LangChain’s subagents page](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents) is explicit: the supervisor stays in the conversation, decides *across turns* which subagent to call (including in parallel), and subagents typically stay **stateless** so their windows stay clean.

Tutorials that start with `create_supervisor` from **langgraph-supervisor** are stale. LangChain’s [migration guide](https://docs.langchain.com/oss/python/migrate/langgraph-supervisor) says that package is **no longer actively maintained**. The replacement is `create_agent` plus subagents wrapped as `@tool` functions.

On Google’s stack, the same idea is a **collaborative workflow**: one coordinator plus `sub_agents`. [ADK’s multi-agent workflows page](https://google.github.io/adk-docs/agents/multi-agents/) (Google, **2026**) also documents graph, dynamic, and template (sequence / loop / parallel) flows. That is project 2 on Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) page.

## When to Use Multi-Agent Systems (and When Not To)

Anthropic’s [when-to-use article](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them) gives three constraints. Use a MAS when **at least one** is true:

1. **Context pollution** — order history, a PDF dump, or a long tool trace poisons the next decision.
2. **True parallelism** — independent slices (three companies, three languages, three ticketing systems) that do not need each other’s raw tokens.
3. **Conflicting specialties** — a conservative compliance voice and a fast-path ops voice should not share one prompt.

Skip the split when the work is one chain of decisions (debug this class, draft this email, decide then act). Anthropic’s Research post says **coding** is a poor first MAS domain: few truly parallel slices, and models are still weak at live delegation. Reddit threads on [r/AI_Agents](https://www.reddit.com/r/AI_Agents/comments/1v1r82w/you_dont_need_a_multiagent_setup/) and [r/LLMDevs](https://www.reddit.com/r/LLMDevs/comments/1vzwhim/at_what_point_is_multiagent_better_than_one_good/) repeat that rule — treat them as opinion.

If your “team” is researcher + writer + critic on a **sequential** blog post, you built a slower single agent with extra summaries. Start with **skills** or a better tool list. [MCP](/blog/2026-12-15-what-is-mcp-in-ai) standardizes tools; it does not multiply agents.

## Multi-Agent Systems Examples (Architecture You Can Draw)

**Multi-agent systems examples** that match a weekend lab, not a warehouse robot fleet:

- **Parallel research** — lead plans; three search subagents; lead writes. Closest to Anthropic Research.
- **Planner / executor / reviewer** — the names on Monk’s Week 4. The planner never sends the email; the executor never approves a refund; the reviewer never calls `refund()`. That is a **permission** split, not a vibe.
- **Support coordinator** — ADK-style: a root agent transfers to “policy lookup” or “account lookup,” then comes back. Matches project 2 on the [AI Agent Engineering](/courses/ai-agent-engineering) page (Google ADK customer-support agent).
- **Agentic RAG** — retrieval is a *tool* the agent may call twice, not a fixed retrieve-then-generate pipe. Different subject from [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use); do not rebuild RAG here.

[GitHub’s 14 August 2026 explainer](https://github.com/resources/articles/what-are-multi-agent-systems/) frames the extra loop as perceive → reason → act → **communicate → coordinate**. If you cannot name the coordinate step, you still have one agent.

## How to Build a Multi-Agent System (LangGraph and Google ADK)

**How to build a multi-agent system** for a first US/Canada portfolio piece:

1. **Ship one agent with tools** and a [golden eval](/blog/2026-12-16-what-is-llm-evaluation). If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**). [Contact us for pricing](/contact).
2. **Draw the split on paper:** who owns which tools, what the subagent must return (a short structured summary, not a novel), and what the lead is not allowed to do.
3. **LangGraph / LangChain:** wrap each specialist in `create_agent`, expose it as a tool, put those tools on the supervisor ([subagents](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents)). Persist state if the human must approve a step — that is the graph, covered in [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph).
4. **Google ADK:** a coordinator with `sub_agents` and distinct `description` fields ([ADK workflows](https://google.github.io/adk-docs/agents/multi-agents/)). Ambiguous descriptions are the usual mis-route.
5. **Trace every hop** (Langfuse / Langsmith are on Monk’s live stack) and [deploy a URL](/blog/2026-12-08-how-to-deploy-ai-agents-to-production). A diagram without a live endpoint is still a demo.

People also search **CrewAI vs LangGraph**. Monk’s live courses teach **LangChain + LangGraph** and **Google ADK**, not CrewAI. Compare frameworks after you can explain why you split; do not pick a brand because a YouTube thumbnail said “multi-agent.”

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program, Module 5 Agentic AI) is the one-agent on-ramp. [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn This

**Multi agent systems course** queries in US and CA Suggest often resolve to Coursera or a CrewAI workshop. For a working professional, the useful unit is **Week 4**, not a new product name.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas, **5:00–7:00 AM MST** in Alberta. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). **Week 4 — Multi-Agent, HITL & Production**: planner, executor, reviewer; both projects **deployed by Week 4**. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is a multi-agent system?

Several agents with **separate contexts** (and usually separate tools) coordinated by code. [Anthropic](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them) is the definition job posts mean. One chatbot with plugins is not it.

### What is a multi-agent system in the context of agentic AI?

Agentic AI is *one* loop that plans and acts ([agentic vs generative](/blog/2026-12-09-agentic-ai-vs-generative-ai)). A MAS is *several* of those loops that must **coordinate**. You can have agents without a team.

### Multi-agent vs single agent — which should I start with?

**Single agent.** [Azure](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) and [LangChain](https://docs.langchain.com/oss/python/langchain/multi-agent) both start there. Add a second agent when you can name isolation, parallelism, or a permission boundary.

### What is a key advantage of multi-agent systems?

Isolated context and parallel slices — more *capacity*, not a smarter model. Anthropic’s [Research system](https://www.anthropic.com/engineering/multi-agent-research-system) is the published breadth-first example; it also costs far more tokens than chat.

### What is an orchestrator agent (or a supervisor)?

The lead that decomposes the task, calls specialists, and merges results. In LangChain, that is the [subagents / supervisor](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents) pattern (specialists as tools). A router classifies once and does not keep that job.

### When should I use a multi-agent system?

When context from one subtask pollutes another, subtasks are independent, or specialties conflict. Otherwise the [3–10× token overhead](https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them) is the whole design.

### How do I build a multi-agent system with LangGraph or Google ADK?

LangGraph: `create_agent` supervisor + tool-wrapped subagents — not the unmaintained `langgraph-supervisor` package ([migrate](https://docs.langchain.com/oss/python/migrate/langgraph-supervisor)). ADK: coordinator + `sub_agents` ([workflows](https://google.github.io/adk-docs/agents/multi-agents/)). Trace it, then put a URL on it.

### Is ChatGPT a multi-agent system?

No. One assistant, one context, even with tools. It *can host* a MAS if the product spawns subagents with their own windows — that is a product feature, not “chat.”

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas, Alberta, and the Pacific coast before you enroll. Then Week 4 of [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## Split only when one context is the bottleneck

**What is a multi-agent system in AI** is not a badge you add to a README. It is a team with contracts: who may call which tool, what must be returned, and how you [evaluate](/blog/2026-12-16-what-is-llm-evaluation) the *handoff*. Maryland and Alberta hiring managers can click a URL; they cannot debug your four-agent diagram.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai).
