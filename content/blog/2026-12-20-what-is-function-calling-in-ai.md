---
title: "What Is Function Calling in AI? Tool Calling Explained"
slug: "2026-12-20-what-is-function-calling-in-ai"
description: "What is function calling in AI? Tool calling vs MCP, JSON Schema, and how US/Canada learners add tools. Contact us for pricing."
date: "2026-12-20"
tags: ["Function Calling", "Tool Calling", "AI Agents", "LangChain", "JSON Schema"]
author: "Showmik Bose"
---

**What is function calling in AI?** It is the contract that lets a language model *request* a named function with typed arguments — weather, a ticket lookup, a refund — while **your application** runs the code and sends the result back. If you are in Maryland, Texas, Ontario, or Alberta and job posts name “function calling,” “tool calling,” or “tool use” next to LangGraph, this is that loop. For United States and Canada learners only (USD/CAD, Eastern time). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Related: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [what MCP is](/blog/2026-12-15-what-is-mcp-in-ai), [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use). Those cover the agent loop, the connector protocol, and retrieval. This post is **how the model asks for a tool**.

## What Is Function Calling in AI

[OpenAI’s function-calling guide](https://developers.openai.com/api/docs/guides/function-calling) defines **function calling** (also known as **tool calling**) as how a model interfaces with systems *outside* its training data. You declare tools. The model may return a **tool call**. You execute it. You send the **tool call output** back so the model can finish in English — or call another tool.

[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) uses the same two names: **tool use (also called function calling)**. [Google’s Gemini docs](https://ai.google.dev/gemini-api/docs/function-calling) are blunt: **the model does not execute the function itself**. [Martin Fowler’s 6 May 2025 note](https://martinfowler.com/articles/function-call-LLM.html) is the sentence to keep: the LLM constructs a data structure; a *separate* program runs it.

Two things that are *not* function calling:

- **The model writing a Python `def`.** A code-interpreter *product* may run sandboxed code as a *built-in* tool. That is still a tool the platform executes. It is not “the weights ran `refund()`.”
- **A chatbot that pastes JSON in the chat.** Native function calling is a **typed API field** (OpenAI `tools`, Anthropic `tool_use` blocks, Gemini `function_call`). You parse a structured object, not a paragraph you hope is valid JSON.

Monk is **online only** — no US or Canadian campus. Your lab is a laptop, one schema, and a function you can breakpoint.

## Function Calling vs Tool Calling

**Function calling vs tool calling** is almost always a naming collision, not two technologies.

[LangChain’s models page](https://docs.langchain.com/oss/python/langchain/models) says it in one line: you may hear “function calling”; **they use it interchangeably with tool calling**. OpenAI’s current guide uses both in the same heading. Anthropic’s overview does the same.

The useful split is *kind of tool*, not the slogan:

| Kind | Who runs it | What you define | First use |
| --- | --- | --- | --- |
| **Function tool** | **Your** process | JSON Schema (name, description, parameters) | `get_order(order_id)` |
| **Custom / free-form tool** | **Your** process | A tool that takes text, not a strict schema | A DSL, a shell snippet |
| **Built-in / server tool** | The **vendor** | You enable web search, code interpreter, hosted MCP | “Search the live web” |

That table is OpenAI’s [functions versus tools](https://developers.openai.com/api/docs/guides/function-calling) section, plus Anthropic’s [client vs server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview). Fowler treats **tool calling** as the broader modern term because it includes those built-ins. A Reddit thread that calls function calling “one step” and tool calling “the agent loop” is **opinion** — [LangChain’s agent definition](https://docs.langchain.com/oss/python/langchain/agents) is the loop: **a model calling tools until the task is done**. One call is still function calling. Many calls in a `while` is still function calling.

Tutorials that send a Chat Completions **`functions`** parameter are stale. The live OpenAI guide registers **`tools`** with `"type": "function"`. Same idea, current field names.

## How Function Calling Works (JSON Schema)

**How does function calling work in an LLM?** OpenAI lists five steps. Gemini lists the same handshake. Anthropic keys the loop on `stop_reason: "tool_use"`.

1. **Declare** the tool: name, description, parameters as [JSON Schema](https://developers.openai.com/api/docs/guides/function-calling) (`type`, `properties`, `required`).
2. **Call the model** with the user message **and** that tool list.
3. **Receive a tool call** — or ordinary text. If it is a call, you get a name plus arguments (and a `call_id` / `tool_use` id).
4. **Execute in your app.** Validate the arguments against the schema. Run *your* function. Time it out.
5. **Send the result back.** The model answers, or it emits **another** call.

[Gemini](https://ai.google.dev/gemini-api/docs/function-calling) names two extras job posts mean: **parallel function calling** (several calls in one turn) and **compositional** calling (call B after A’s result). OpenAI’s guide: a single response can request several calls; **count each one** before you run it, and set a deadline.

The description is the prompt. LangChain’s [tools page](https://docs.langchain.com/oss/python/langchain/tools) uses the function **docstring** as that description and **requires type hints** so the schema is not guesswork. Prefer `snake_case` names; some providers reject spaces.

A tool that *writes* (refund, delete, email) is not “safe because the model cannot execute.” The model cannot execute. **You** still can. LangChain’s write-tool rule: take the caller identity from **runtime context**, not from a model-supplied `user_id` argument.

## Function Calling vs MCP (and vs RAG)

**Function calling vs MCP** is layer vs protocol. [MCP](/blog/2026-12-15-what-is-mcp-in-ai) is how a host *discovers* a growing catalog of tools without a custom connector per vendor. Function calling is still what the *model API* does with a schema: emit a structured call. Fowler’s MCP section is the same split: MCP adds runtime discovery; it does not replace the JSON request. You still write functions. A LangChain MCP adapter still bottoms out in a callable.

**Function calling vs RAG** is action vs lookup.

- **RAG** retrieves chunks you ingested (policy PDF, FAQ). Architecture: [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).
- **Function calling** hits a live system: inventory, tickets, calendar, “send this email.”

A retrieval function *can* be a tool. That is agentic RAG: the agent *may* call retrieve twice. It is still function calling plus an index, not a new kind of intelligence. [Evaluate](/blog/2026-12-16-what-is-llm-evaluation) the call (right tool, right args) the same way you evaluate the answer.

## How to Add Function Calling to an AI Agent (LangChain)

**LangChain tool calling** for a first US/Canada portfolio piece:

1. **One Python function** with type hints and a docstring. If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) (live page: **Optional**; typically 1–2 weeks). [Contact us for pricing](/contact).
2. **Wrap it:** `@tool` from [LangChain tools](https://docs.langchain.com/oss/python/langchain/tools), or `model.bind_tools([...])` if you are driving the loop yourself ([models](https://docs.langchain.com/oss/python/langchain/models)).
3. **Let the harness loop:** `create_agent(model=..., tools=[...])` ([agents](https://docs.langchain.com/oss/python/langchain/agents)). That *is* the agent: model + tools until stop. Graph details live in [LangChain vs LangGraph](/blog/2026-12-11-langchain-vs-langgraph).
4. **Google ADK:** put the same function on `tools=`; ADK wraps it as a [`FunctionTool`](https://google.github.io/adk-docs/tools-custom/function-tools/) from the signature. That is project 2 on Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) page.
5. **Constrain writes.** Allow-list tools. Validate args. Timeout. Do not let the model pass the identity that authorizes a refund.
6. **Trace it** (Langfuse / Langsmith are on the live stack) and put a URL on it.

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program) is the on-ramp: Module 4 is LangChain with **external tools and APIs**; Module 5 is Agentic AI. [Contact us for pricing](/contact).

## How Working Professionals in the US and Canada Learn This

For a working professional, the useful unit is **Week 1 tools**, not a new product name.

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. The two-month program includes [MLOps Fundamentals](/courses/mlops-fundamentals) before the GenAI track. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). **Week 1** scaffolds both projects with a **base agent loop and first tools**. The live page does **not** print a start clock — confirm it when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is function calling in AI?

A model API feature: the model returns a **structured request** to run a named function with arguments. [OpenAI](https://developers.openai.com/api/docs/guides/function-calling): also known as tool calling. Your application executes it. The weights do not.

### What is function calling vs tool calling?

Vendor synonyms for the same handshake. [LangChain](https://docs.langchain.com/oss/python/langchain/models) uses the names interchangeably. “Tool” is the broader catalog (JSON-Schema functions **plus** built-in search/code/MCP). It is not a smarter loop.

### How does function calling work in an LLM?

Declare a JSON Schema, send it with the prompt, receive a tool call, run your function, send the output back. [Gemini](https://ai.google.dev/gemini-api/docs/function-calling) and [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) describe that same round trip.

### Function calling vs MCP — do I still write tools?

Yes. MCP standardizes *discovery and transport*. Function calling is still how the model *asks*. Details: [what is MCP in AI](/blog/2026-12-15-what-is-mcp-in-ai).

### Function calling vs RAG — what’s the difference?

RAG retrieves ingested documents. Function calling talks to a live API or action. Retrieval can be *one* tool. [RAG vs fine-tuning](/blog/2026-10-24-rag-vs-fine-tuning-when-to-use).

### How do I add function calling in LangChain (or Google ADK)?

LangChain: `@tool` + `create_agent`. ADK: pass the Python function in `tools`; it becomes a `FunctionTool`. Trace it, then put a URL on it. [Tools](https://docs.langchain.com/oss/python/langchain/tools), [ADK function tools](https://google.github.io/adk-docs/tools-custom/function-tools/).

### What is parallel function calling?

Several tool calls in **one** model response, run (carefully) together. Gemini documents parallel and sequential (compositional) calls. OpenAI: count every call against a budget before you execute.

### Does ChatGPT use function calling — and is that what job posts mean?

ChatGPT’s product tools (browse, code, connectors) are *vendor* tool use. Job posts that name LangGraph mean **you** declared a schema, executed it in Python, and logged the trace — not a consumer toggle.

### How should a working professional in the US or Canada learn this?

Weekends, Eastern time. [MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**. Convert for Texas and Alberta (ABT, UTC−6) before you enroll. Then Week 1 of [AI Agent Engineering](/courses/ai-agent-engineering). [Contact us for pricing](/contact). More on the [blog](/blog).

## The model asks. Your code answers.

**What is function calling in AI** is not a plugin logo. It is a typed request you are willing to execute for a Maryland or Alberta user: schema, allow-list, timeout, trace. Start with one `@tool`. Leave discovery to [MCP](/blog/2026-12-15-what-is-mcp-in-ai) when the catalog grows. Leave the wiki in RAG.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai).
