---
title: "What Is MCP in AI? Model Context Protocol Explained for Agents"
slug: "2026-12-15-what-is-mcp-in-ai"
description: "What is MCP in AI? Model Context Protocol explained for US/Canada learners—MCP servers, vs API vs RAG, and how agents use them. Contact us for pricing."
date: "2026-12-15"
tags: ["MCP", "AI Agents", "LangChain", "GenAI", "Tools"]
author: "Showmik Bose"
---

**What is MCP in AI?** MCP is the **Model Context Protocol**: an open standard for connecting an AI application to data, tools, and workflows so the model is not stuck in a chat box. If you are in Maryland, Texas, Ontario, or Alberta and job posts keep naming MCP next to LangGraph or “tool use,” this is the protocol those posts mean. This guide is for United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph), [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use), [deploy AI agents](/blog/2026-12-08-how-to-deploy-ai-agents-to-production). Those cover agents, graphs, retrieval, and a live URL. This post is the **connector standard** those systems plug into.

## What Is MCP in AI (and Why Agents Need a Protocol)

[The official MCP intro](https://modelcontextprotocol.io/docs/getting-started/intro) calls MCP a USB-C port for AI applications: one way to attach files, databases, search, and other tools instead of a custom cable per vendor. Anthropic [open-sourced it on 25 November 2024](https://www.anthropic.com/news/model-context-protocol) and on **9 December 2025** [donated MCP](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation) to the Agentic AI Foundation under the [Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation).

You still need an [agent](/blog/2026-10-23-what-are-ai-agents-how-they-work): a loop that plans, calls tools, and checks results. MCP does not replace that loop. It standardizes *how* the loop discovers and calls someone else’s tools. Monk is **online only** — no US or Canadian campus. The lab is your laptop, one MCP host, and a server you can inspect.

## Model Context Protocol Explained: Host, Client, and Server

[MCP’s architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) (protocol version **2026-07-28**) is a client–server design with three roles:

| Role | What it is | Example |
| --- | --- | --- |
| **MCP host** | The AI app that owns the session and the model | VS Code, Claude Desktop, ChatGPT, your FastAPI agent |
| **MCP client** | One connection object the host creates **per** server | VS Code’s client to Sentry MCP; a second client to a local filesystem server |
| **MCP server** | A program that *provides* context and tools | A local process, or a remote HTTP service |

A “server” here is not a rack in a data centre. A local filesystem process over **stdio** and a remote Sentry service over **Streamable HTTP** are both MCP servers: same JSON-RPC 2.0 messages, different transport.

Two transports matter for a first lab ([architecture](https://modelcontextprotocol.io/docs/learn/architecture)):

- **stdio** — local process, no network hop. Typical on a Maryland or Toronto laptop while you debug with the MCP Inspector.
- **Streamable HTTP** — HTTP POST, optional Server-Sent Events, when the server is not on the same machine. The docs recommend **OAuth** for tokens.

As of **2026-07-28** the protocol is **stateless**: each request carries its version and capabilities, and clients learn what a server supports with `server/discover`. You do not need that handshake memorized to ship a first tool.

## MCP Server Primitives: Tools, Resources, and Prompts

[Server concepts](https://modelcontextprotocol.io/docs/learn/server-concepts) give every MCP server three building blocks. Google Suggest’s **mcp tools vs resources vs prompts** is this table:

| Primitive | Who typically drives it | What it is |
| --- | --- | --- |
| **Tools** | The model | Callable actions (`tools/list`, `tools/call`) — query, send, write |
| **Resources** | The application | Read-only context (file contents, a schema) at a URI |
| **Prompts** | The user | Reusable templates the user picks, not the model auto-firing |

If you only expose tools, you have built what most agent demos need. Resources and prompts are how a host loads *context* without stuffing it into every tool description.

## MCP vs API, Function Calling, and RAG

**MCP vs API.** An HTTP API is a contract *your code* calls. MCP is a contract *a model host* uses to discover and invoke tools. You can wrap an existing REST API in an MCP server; you have not replaced REST. Suggest’s **mcp vs rest api** is “adapter vs endpoint,” not a winner.

**MCP vs function calling.** Function calling is what the *model API* does: it emits a structured call, your process runs a function. MCP is how that process *finds* a growing catalog of tools without a custom connector per vendor. You still write functions. Reddit threads that ask “why MCP if we have function calling?” ([r/AI_Agents](https://www.reddit.com/r/AI_Agents/comments/1jl4vzt/when_we_have_ai_agents_function_calling_and_rag/)) are pointing at that reuse, not a new kind of intelligence.

**MCP vs RAG.** [RAG](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use) retrieves chunks into the prompt. MCP lets the model *act* (and sometimes *read live* data) through tools. They stack: RAG for policy PDFs and metric definitions; an MCP tool to run the SQL. That is the split [r/Rag](https://www.reddit.com/r/Rag/comments/1uddvly/mcp_or_rag_which_and_when_to_use/) and [r/mcp](https://www.reddit.com/r/mcp/comments/1rzpgp0/mcp_compared_to_rag/) keep repeating — treat those threads as opinion, not a benchmark.

## How to Build an MCP Server in Python

**How do I build an MCP server in Python?** Use the [official Python SDK](https://py.sdk.modelcontextprotocol.io/) (v2, Python **3.11+**):

```python
from mcp.server import MCPServer

mcp = MCPServer("Demo")

@mcp.tool()
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b
```

Install with `pip install "mcp[cli]"` (or `uv add "mcp[cli]"`). `uv run mcp dev server.py` starts the server and the **MCP Inspector** so you can call `add` without wiring Claude first. The SDK page is the source for that snippet; type hints become the tool schema.

If Python itself is new, optional [Python Fundamentals](/courses/python-fundamentals) is the prep (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).

A first portfolio proof is small: one tool that hits *your* API or a read-only query, plus a README a hiring manager in Texas or Alberta can follow. Do not start with a write-capable production database. Microsoft’s free [MCP for Beginners](https://github.com/microsoft/mcp-for-beginners) curriculum (README status **4 December 2026**) targets the same **2026-07-28** spec if you want a longer self-paced path.

## LangChain MCP, LangGraph, and Google ADK

Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) stack is Python, **LangChain + LangGraph**, **Google ADK**, model APIs, Langsmith, and FastAPI. The course page does **not** list MCP as a module. The frameworks on that stack *do* document MCP adapters — which is why the keyword shows up next to those names.

[LangChain’s MCP docs](https://docs.langchain.com/oss/python/langchain/mcp) (`pip install "langchain[mcp]"`, `langchain[mcp]>=1.4.0`, **beta**) use `MCPAdapter` to `list_tools()` and pass them into `create_agent`. A URL is Streamable HTTP; a script `Path` is stdio. LangGraph sits on the same tool objects — see [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph) for the graph vs chain split, not for MCP.

[Google ADK’s MCP tools page](https://adk.dev/tools-custom/mcp-tools/) uses `McpToolset` (`pip install "google-adk[mcp]"`) so an `LlmAgent` can call a server’s tools the same way it calls a function tool. That is the client you would attach later to a knowledge-base or ticket MCP server instead of wrapping every function by hand.

Prompting and RAG before the protocol: [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering). Shipping the URL after the tools work: [how to deploy AI agents](/blog/2026-12-08-how-to-deploy-ai-agents-to-production).

## How Working Professionals in the US and Canada Learn MCP

**MCP for beginners** as a working professional: weekends, a published Eastern-time clock for the combined program, and one Inspector-tested server — not a catalog of every public MCP.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December that is **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas, **5:00–7:00 AM MST** in Alberta, **4:00–6:00 AM PST** on the Pacific coast, and **8:00–10:00 AM AST** in Atlantic Canada. GenAI is prompting → RAG → LangChain → intro agents. [Contact us for pricing](/contact).

Already calling an LLM and need production agents? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is MCP in AI?

MCP is the **Model Context Protocol**, an open standard for connecting AI apps to tools and data. [The official intro](https://modelcontextprotocol.io/docs/getting-started/intro) uses a USB-C analogy. It is not a model, not a vector database, and not an agent framework.

### What is an MCP server (and how is it different from a client or host)?

The **host** is the app (VS Code, Claude, your agent). The **client** is one connection the host opens per server. The **server** exposes tools, resources, and prompts. Local stdio servers and remote Streamable HTTP servers are both MCP servers. Details: [architecture](https://modelcontextprotocol.io/docs/learn/architecture).

### MCP vs API — what’s the difference?

An API is what *code* calls. MCP is how a *model host* discovers and invokes tools over JSON-RPC. Wrapping a REST API in an MCP server is a common first project, not a replacement for HTTP.

### MCP vs RAG — which should I use?

Both, for different jobs. RAG injects retrieved text. MCP exposes actions (and live reads) as tools. For a SQL copilot: RAG for schema/docs, MCP to run the query.

### MCP vs function calling — do I still write tools in my agent?

Yes. Function calling is the model emitting a tool call. MCP is a standard way to *publish and discover* those tools so you are not maintaining one-off connectors. LangChain’s `MCPAdapter` and ADK’s `McpToolset` turn MCP tools into the same tool objects your agent already calls.

### How do I build an MCP server in Python?

Install the [Python SDK](https://py.sdk.modelcontextprotocol.io/) (`mcp[cli]`, Python 3.11+), decorate functions with `@mcp.tool()`, and inspect them with `mcp dev`. One read-only tool plus a README is enough for a first artifact.

### How do LangChain and Google ADK use MCP?

LangChain: [`MCPAdapter`](https://docs.langchain.com/oss/python/langchain/mcp) (beta as of the live docs). Google ADK: [`McpToolset`](https://adk.dev/tools-custom/mcp-tools/). Both are clients to *your* or a third-party MCP server. [Contact us for pricing](/contact) for the six-week cohort that uses those frameworks.

### Do I need MCP to start building AI agents?

No. Start with one function tool and a [deployed URL](/blog/2026-12-08-how-to-deploy-ai-agents-to-production). Add MCP when you want reusable, host-agnostic tool servers — or when a posting in the US or Canada names it.

### How should a working professional in the US or Canada learn MCP?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas, Alberta, and the Pacific coast before you enroll. Pair a small Python MCP server with the agent stack you actually ship. [Contact us for pricing](/contact). More on the [blog](/blog).

## Standardize the plug, then ship the agent

**What is MCP in AI** is not “another agent framework.” It is the plug. Learn host / client / server, ship one Python tool, then attach it from LangChain or Google ADK. RAG and function calling stay in the picture.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), [MLOps & GenAI](/courses/mlops-genai), and [MLOps Fundamentals](/courses/mlops-fundamentals).
