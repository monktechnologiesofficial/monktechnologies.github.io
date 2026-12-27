---
title: "What Is A2A Protocol in AI? Agent2Agent vs MCP"
slug: "2026-12-27-what-is-a2a-protocol"
description: "What is A2A protocol in AI? Agent2Agent vs MCP, agent cards, and how US/Canada learners use it with Google ADK. Contact us for pricing."
date: "2026-12-27"
tags: ["A2A Protocol", "Agent2Agent", "MCP", "AI Agents", "Google ADK"]
author: "Showmik Bose"
---

**What is A2A protocol** in AI? It is the **Agent2Agent** open standard: a shared HTTP language so one agent can discover another, hand it a task, and get a result back — even when the two agents were built on different frameworks or run in different companies. If you are in Maryland, Texas, Ontario, or Alberta and a job post names A2A next to MCP or Google ADK, this is that protocol. United States and Canada learners only (USD/CAD, Eastern time). [Contact us for pricing](/contact).

Related: [what is MCP in AI](/blog/2026-12-15-what-is-mcp-in-ai), [multi-agent systems](/blog/2026-12-17-what-is-a-multi-agent-system), [best AI agent frameworks in 2026](/blog/2026-12-26-best-ai-agent-frameworks-2026). Those cover tools, splitting work inside one app, and which SDK to learn. This post is **agent-to-agent on the wire**. Monk is **online only** — no US or Canadian campus.

## What Is A2A Protocol in AI

The [official A2A overview](https://a2a-protocol.org/latest/topics/what-is-a2a/) calls A2A an **open standard for communication between AI agents**. Agents stay autonomous: they do not share memory, prompts, or tools. The remote agent is a black box — you send work and get status and artifacts.

That is the opposite of wrapping another agent as a [function-calling](/blog/2026-12-20-what-is-function-calling-in-ai) tool. A tool is a short, structured call. An agent can ask a clarifying question, run for hours, or pause for a human. A2A is built for that longer conversation. [Google’s 9 April 2025 announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/) said A2A **complements** Anthropic’s Model Context Protocol rather than replacing it.

[A2A’s core concepts](https://a2a-protocol.org/latest/topics/key-concepts/) name three actors:

| Actor | Role |
| --- | --- |
| **User** | A person or a service that states a goal |
| **A2A client** | The agent (or app) that starts the request |
| **A2A server** | The remote agent that exposes an HTTP endpoint |

Five objects show up on the wire: an **Agent Card** (who you are talking to), a **Task** (stateful work with an ID and a lifecycle), a **Message** (one turn), a **Part** (text, a file, or JSON inside that turn), and an **Artifact** (the deliverable). Transport is HTTP(S). Payload is [JSON-RPC 2.0](https://a2a-protocol.org/latest/topics/key-concepts/) on the JSON-RPC binding; spec v1.0 also defines gRPC and HTTP/REST.

## A2A Protocol vs MCP

**A2A protocol vs MCP** is the comparison readers search first. They are not two brands of the same cable.

The [A2A and MCP comparison](https://a2a-protocol.org/latest/topics/a2a-and-mcp/) is explicit. **MCP is vertical** — it deepens one agent with databases, APIs, files, and other tools. **A2A is horizontal** — it reaches another agent that may belong to a different team, vendor, or cloud. That other agent can negotiate, ask for more input, and keep task state.

A Maryland claims workflow makes the split concrete:

- Your support agent uses **MCP** to read a policy PDF and a ticket API.
- When the claim needs a specialist that lives in another process (or another vendor), the support agent uses **A2A** to delegate a task, not to call `lookup_claim()` as if the specialist were a calculator.

If both processes are yours and you already have a typed queue, A2A is optional. It pays off when you do not own the other loop and still need discovery, task IDs, cancel, and streaming — the gap our [MCP post](/blog/2026-12-15-what-is-mcp-in-ai) left open.

IBM’s older **Agent Communication Protocol (ACP)** appears under `mcp vs a2a vs acp`. The [Agentic AI Foundation’s 17 August 2026 post](https://aaif.io/blog/a2a-joins-aaif) states that IBM’s ACP **merged into A2A in August 2025**. Do not start a new ACP stack.

## Agent Cards: How Agents Discover Each Other

An **A2A agent card** is a JSON business card. [Agent discovery](https://a2a-protocol.org/latest/topics/agent-discovery/) lists identity (`name`, `description`, `provider`), the service URL, capabilities such as streaming or push notifications, authentication schemes, and **skills** (id, name, input/output modes, examples).

The recommended public path follows RFC 8615: `https://{agent-server-domain}/.well-known/agent-card.json`. A client GETs that URL, then talks to the endpoint on the card. Older posts still say `/.well-known/agent.json` — that is not the current path.

Three discovery modes are documented: **well-known URI** (public or domain-scoped), **curated registries** (the spec does not standardize a registry API), and **direct configuration** (a URL you already know — typical for a first laptop lab). Cards can include sensitive URLs. Use authenticated **extended** cards for detail, HTTP access control on the well-known endpoint, and no static secrets in the card.

## How A2A Protocol Works

**How does A2A protocol work?** The [overview’s request lifecycle](https://a2a-protocol.org/latest/topics/what-is-a2a/) is three stages:

1. **Discover** — GET the Agent Card.
2. **Authenticate** — read `securitySchemes` and obtain a token when required (for example OpenID Connect). Credentials travel in HTTP headers, not inside A2A JSON.
3. **Message** — `SendMessage` for a single request/response, or `SendStreamingMessage` for Server-Sent Events as the task moves through submitted → working → artifacts → completed.

[Interaction patterns](https://a2a-protocol.org/latest/topics/key-concepts/) add polling for long jobs and **push notifications** (the server calls your webhook) when the client is disconnected. A `contextId` groups related tasks. Opaque execution is a design principle: collaboration happens through declared capabilities, not shared internals.

That is also why A2A is not a [multi-agent system](/blog/2026-12-17-what-is-a-multi-agent-system) by itself. A multi-agent graph inside one Python process can still be LangGraph nodes. A2A starts when the other agent is a **network peer**.

## Google A2A Protocol, Linux Foundation, and v1.0

**Google A2A protocol** is the search phrase. The trail is public: Google [announced](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/) it on **9 April 2025**; the [Linux Foundation launched](https://www.linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents) the project on **23 June 2025** in Denver; [spec v1.0.0](https://github.com/a2aproject/A2A/releases/tag/v1.0.0) landed **12 March 2026** ([JSON-RPC, gRPC, and HTTP/REST](https://a2a-protocol.org/latest/whats-new-v1/); signed Agent Cards; multi-tenancy; modernized OAuth including PKCE); and A2A [joined the Agentic AI Foundation](https://aaif.io/blog/a2a-joins-aaif) on **17 August 2026**, in the same home as MCP.

The spec and Python SDK are **Apache 2.0**. [AAIF](https://aaif.io/blog/a2a-joins-aaif) states that Google Cloud (ADK, Agent Engine, Cloud Run, GKE), Azure AI Foundry, and AWS Bedrock AgentCore can host or speak A2A. Those are that page’s platform claims — not a ranking, and not a Monk syllabus.

## A2A Protocol Python SDK and Google ADK

For a first **A2A protocol Python** lab, install [`a2a-sdk`](https://pypi.org/project/a2a-sdk/) (`pip install a2a-sdk`). [PyPI](https://pypi.org/project/a2a-sdk/) lists Apache-2.0, **Python 3.10+**, spec **1.0** with 0.3 compatibility, and JSON-RPC, HTTP+JSON/REST, and gRPC. Source: [a2aproject/a2a-python](https://github.com/a2aproject/a2a-python). Use the [Python tutorial](https://a2a-protocol.org/latest/tutorials/python/).

If you already build with **Google ADK**, [ADK’s A2A docs](https://adk.dev/a2a/) cover exposing and consuming. Python is supported; Go, Java, and Kotlin A2A support is **experimental**. Expose with `to_a2a(root_agent)` (Starlette app, auto-generated Agent Card) or `adk api_server --a2a`. Consume with `RemoteA2aAgent` against the other agent’s card URL.

**A2A protocol LangGraph** is a search phrase, not a second runtime. LangGraph is still the graph. [LangSmith Agent Server](https://docs.langchain.com/langsmith/server-a2a) documents JSON-RPC at `/a2a/{assistant_id}` (v1.0; v0.3 method names accepted; no gRPC or HTTP+JSON there). Use that page if you already deploy on Agent Server.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [Contact us for pricing](/contact).

## When a Working Professional in the US or Canada Should Use A2A

Learn A2A when the other agent is **not** a function in your repo:

1. Another team’s agent, another vendor, or another cloud — Agent Card + task lifecycle beats a one-off webhook.
2. The job might run long, stream, or ask a follow-up — MCP tool calls are the wrong shape.
3. You already know MCP and [function calling](/blog/2026-12-20-what-is-function-calling-in-ai), and the next gap is **delegation**, not another database connector.

Stay on MCP + one graph when every agent shares a process and a checkpointer. That is still the right default for a weekend [multi-agent](/blog/2026-12-17-what-is-a-multi-agent-system) lab.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. GenAI includes **Module 5 Agentic AI**. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). Two deployed projects: LangChain + LangGraph, and Google ADK. **Week 4 — Multi-Agent, HITL & Production**. The live page does **not** print a start clock and does **not** name A2A as a week title; ADK’s A2A guides are how you extend that stack. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is A2A protocol in AI?

A2A (Agent2Agent) is an open standard for AI agents to discover each other, delegate tasks, and exchange messages and artifacts over HTTP. It does not replace your model, your prompts, or MCP. Official overview: a2a-protocol.org.

### What is A2A protocol vs MCP?

MCP connects one agent to tools and data (vertical). A2A connects one agent to another agent (horizontal). Use both: MCP inside the agent, A2A across agents. See the A2A vs MCP page on a2a-protocol.org and our MCP guide.

### What is an agent card in A2A?

A JSON document that describes an A2A server: identity, URL, skills, capabilities, and how to authenticate. Public agents host it at /.well-known/agent-card.json. It is discovery metadata, not the model.

### How does A2A protocol work?

Fetch the Agent Card, authenticate per the card’s security schemes, then SendMessage or SendStreamingMessage. The server returns a Task (long-running) or a Message (immediate). Status can stream over SSE or arrive via webhook.

### What is Google A2A protocol, and who governs it now?

Google announced it on 9 April 2025, donated it to the Linux Foundation on 23 June 2025, shipped spec v1.0 on 12 March 2026, and it joined the Agentic AI Foundation on 17 August 2026. The spec is Apache 2.0.

### Is there an A2A protocol Python SDK?

Yes. pip install a2a-sdk (Python 3.10+, Apache 2.0). Google ADK can expose an agent with to_a2a() and consume one with RemoteA2aAgent. Target a2a-sdk 1.x for new work.

### Do I need A2A if I already use LangGraph?

Not inside one graph. LangGraph coordinates nodes in your process. A2A is for a peer on the network. LangSmith Agent Server optionally exposes /a2a/{assistant_id} if you deploy there.

### Should a working professional in the US or Canada learn A2A?

Learn MCP first, then A2A when you must call an agent you do not own. Monk’s AI Agent Engineering path is LangGraph plus Google ADK on weekends. Contact us for pricing. More guides on the blog.

## Treat A2A as the peer-agent cable, not a second MCP.

The useful unit is one Agent Card you can GET and one task whose status you can explain.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
