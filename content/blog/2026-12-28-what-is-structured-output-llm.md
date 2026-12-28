---
title: "What Is Structured Output in LLMs? JSON Schema vs JSON Mode"
slug: "2026-12-28-what-is-structured-output-llm"
description: "What is structured output in an LLM? JSON Schema vs JSON mode, Pydantic, and LangChain for US/Canada builders. Contact us for pricing."
date: "2026-12-28"
tags: ["Structured Outputs", "JSON Schema", "LangChain", "Pydantic", "AI Agents"]
author: "Showmik Bose"
---

**What is structured output** in an LLM? It is a contract that constrains the model's *finished* answer to a JSON Schema you define — fields, types, enums — so your Python code can parse it without hoping the paragraph is valid JSON. If you are in Maryland, Texas, Ontario, or Alberta and a job post names “structured outputs,” Pydantic, or `json_schema` next to LangChain, this is that API feature. United States and Canada learners only (USD/CAD, Eastern time). [Contact us for pricing](/contact).

Related: [what is function calling in AI](/blog/2026-12-20-what-is-function-calling-in-ai), [prompt engineering skill stack](/blog/2026-12-12-prompt-engineering-skill-stack), [what is LLM evaluation](/blog/2026-12-16-what-is-llm-evaluation). Those cover tool calls, hiring skills, and scoring. This post is **schema-shaped final JSON**, not a tool the model asks you to run. Monk is **online only** — no US or Canadian campus.

## What Is Structured Output in an LLM

[OpenAI’s structured outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) defines **Structured Outputs** as constraining completed, **non-refusal** model output to a JSON Schema you supply. The application still has to handle refusals, truncated replies, API errors, and any business rule the schema does not encode (a `priority` enum of `"low" | "medium" | "high"` does not prove the ticket is actually high).

That is the opposite of prompting “reply as JSON” and regex-ing the backticks. Native structured output is a **typed API field**: OpenAI `response_format` / `text.format` with `type: "json_schema"`, Anthropic `output_config.format`, Gemini `response_format` with `mime_type: "application/json"`. You parse an object. You do not scrape a chat bubble.

A Maryland claims desk makes the shape concrete:

- Unstructured: “This looks like a high-priority water-damage claim; you should escalate.”
- Structured: `{"category": "property", "priority": "high", "summary": "Water damage, unit 4B", "needs_human": true}`

The second row is what a FastAPI handler, a spreadsheet, or a [LangGraph](/blog/2026-12-11-langchain-vs-langgraph) node can consume. The first row is a paragraph you hope to split.

OpenAI’s Python SDK accepts a [`pydantic.BaseModel`](https://developers.openai.com/api/docs/guides/structured-outputs); the JavaScript SDK accepts Zod. Those helpers still compile to JSON Schema on the wire.

## Structured Outputs vs JSON Mode

**JSON mode vs structured output** is the comparison Google Suggest returns. They are not two names for the same switch.

OpenAI’s guide is explicit. **JSON mode** (`type: "json_object"`) guarantees *valid JSON*. It does **not** guarantee your keys, required fields, or enums. **Structured Outputs** (`type: "json_schema"`) is the evolution: valid JSON *and* schema adherence for the supported schema subset. OpenAI [recommends Structured Outputs instead of JSON mode when the model supports it](https://developers.openai.com/api/docs/guides/structured-outputs). Chat Completions lists `json_schema` from **`gpt-4o-mini`**, **`gpt-4o-2024-08-06`**, and later; older snapshots stay on JSON mode.

JSON mode has a gotcha the schema path does not: you must instruct the model to produce JSON, and [the API errors if the string “JSON” never appears in the context](https://developers.openai.com/api/docs/guides/structured-outputs). During function-calling argument generation, JSON mode is already on — that is tool JSON, not your user-facing object.

[OpenAI introduced Structured Outputs on 6 August 2024](https://openai.com/index/introducing-structured-outputs-in-the-api/). That post reports a perfect **100%** on *OpenAI’s own* complex JSON-schema evals for `gpt-4o-2024-08-06`. Treat that as their published eval, not a guarantee that every later model, every schema, or every vendor matches it. The live guide still tells you to catch refusals and incomplete generations.

## Structured Outputs vs Function Calling

**Structured outputs vs function calling** is the other collision. They both use JSON Schema. They answer different questions.

[OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs) and [Gemini](https://ai.google.dev/gemini-api/docs/structured-output) draw the same line:

| Feature | What you are shaping | When to use it |
| --- | --- | --- |
| **Function calling** | A **tool request** (name + arguments) | The model needs *your* code to look up an order, send email, or query a DB |
| **Structured outputs** | The **final answer** as JSON | You will parse, store, or render the completion — extraction, classification, a report object |

Function calling is the loop in [what is function calling](/blog/2026-12-20-what-is-function-calling-in-ai): declare tools, receive a call, execute, send the result back. Structured output is “when you are done talking, the text block must be this object.”

You can use both in one request. Anthropic’s [structured outputs page](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) splits **JSON outputs** (`output_config.format`) from **strict tool use** (`strict: true` on tools). Check each content block’s type: Claude might `tool_use` first and only then emit the JSON text. Gemini’s 3/4-series docs describe combining structured outputs with built-in tools as a preview — read that page before you depend on it.

A fake “function” whose only job is to return the answer is the old workaround. Prefer native `json_schema` when the provider has it. Keep function calling for side effects.

## OpenAI Structured Outputs with JSON Schema and Pydantic

For a first **OpenAI structured outputs** lab, define the object in Python, then let the SDK attach the schema.

```python
from pydantic import BaseModel, Field

class TicketTriage(BaseModel):
    category: str = Field(description="One of: billing, technical, property, other")
    priority: str = Field(description="low, medium, or high")
    summary: str
    needs_human: bool
```

On the [Responses API](https://developers.openai.com/api/docs/guides/structured-outputs) that is `responses.parse(..., text_format=TicketTriage)` (or `text.format` with `type: "json_schema"`, a `name`, `strict: true`, and the schema). On Chat Completions the equivalent is `response_format: { "type": "json_schema", "json_schema": { "name": "...", "strict": true, "schema": ... } }`.

Strict mode supports a **subset** of JSON Schema. Nested objects typically need `"additionalProperties": false` and a `required` list. The first request with a *new* schema can add latency while the API compiles it; later calls with the same schema do not pay that again.

If Python is new, optional [Python Fundamentals](/courses/python-fundamentals) is self-paced, typically **1–2 weeks** (live page duration: **Optional**). [Contact us for pricing](/contact).

## LangChain Structured Output

**LangChain structured output** is the portable wrapper you want in a weekend lab, because Monk’s [AI Agent Engineering](/courses/ai-agent-engineering) stack is LangChain + LangGraph (and Google ADK as the second project).

On a chat model, [LangChain’s models page](https://docs.langchain.com/oss/python/langchain/models) documents `with_structured_output`. Three `method` values:

- `'json_schema'` — the provider’s native structured-output API (default on ChatOpenAI)
- `'function_calling'` — force a tool whose arguments *are* the object (fallback)
- `'json_mode'` — valid JSON; you still describe the schema in the prompt

Pass a Pydantic class and LangChain validates the result. Pass a TypedDict or a raw JSON Schema dict and you validate yourself.

Inside an agent, [LangChain’s structured-output page](https://docs.langchain.com/oss/python/langchain/structured-output) puts the schema on `create_agent(..., response_format=...)`. `ProviderStrategy` uses native APIs (OpenAI, Anthropic, Gemini, xAI). `ToolStrategy` uses a tool call for everyone else. If you pass the Pydantic type directly, LangChain picks a strategy from the model profile. The parsed object lands on `structured_response` in the agent state — that is the field a FastAPI route should return, not `messages[-1].content`.

Do not claim this is a named Monk week. The live [AI Agent Engineering](/courses/ai-agent-engineering) page lists **typed schemas** under clean agentic code, **Week 1** tools, and OpenAI/Anthropic APIs on the stack. That is the natural home for this lab. [Contact us for pricing](/contact).

## Claude and Gemini Structured Outputs

US and Canada job posts will not stay on one vendor.

**Claude structured outputs:** send the schema in [`output_config.format` with `type: "json_schema"`](https://platform.claude.com/docs/en/build-with-claude/structured-outputs). Anthropic is blunt: the schema applies to Claude’s *direct* text, not to tool calls, tool results, or thinking. Objects need `additionalProperties: false`. Anthropic also says mismatches are *rare*, not impossible — on newer models a stop reason can flag them. Strict tool use is a separate flag.

**Gemini structured outputs:** set [`response_format` with `mime_type: "application/json"` and a `schema`](https://ai.google.dev/gemini-api/docs/structured-output). The Python SDK accepts Pydantic. Google’s table matches OpenAI’s: structured outputs format the **final** response; function calling takes **action**. Several JSON Schema keywords (`minLength`, `maxLength`, `uniqueItems`, …) are **not** enforced by the grammar — validate those in your app, which is why Pydantic `model_validate_json` still earns its keep.

[Evaluate](/blog/2026-12-16-what-is-llm-evaluation) the *values* (wrong category, invented email) the same way you evaluate any completion. Schema adherence is syntax. Groundedness is a different test.

## A First Lab for Working Professionals in the US and Canada

You do not need a new course titled “structured outputs.” You need one schema on a task you already have.

1. Pick a **closed object**: ticket triage, invoice fields, or a research-report outline with `title`, `bullets`, `sources`, `confidence`. Avoid an open-ended essay.
2. Write the Pydantic model. Put meaning in `Field(description=...)`. Descriptions are the prompt.
3. Call **one** provider with native `json_schema` (or LangChain `with_structured_output`). Log refusals and parse errors.
4. Only then attach tools. Extraction does not need a refund function.

[Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) (part of the two-month program) is the on-ramp: **Module 2 Prompt Engineering**, **Module 4 LangChain**, **Module 5 Agentic AI**. [Contact us for pricing](/contact).

[MLOps & GenAI](/courses/mlops-genai) is Saturday and Sunday, **7:00–9:00 AM EST**, **4 hours/week**, **two months** (the page also notes 2–3 months), no prior AI/ML required. In December: **7:00–9:00 AM** in Maryland and Ontario, **6:00–8:00 AM CST** in most of Texas. Alberta observes year-round [Alberta Time (ABT, UTC−6)](https://www.alberta.ca/albertas-new-time-system-abt) as of 1 November 2026, so the same window is **6:00–8:00 AM ABT** in Calgary and Edmonton — not 5:00 AM MST. [Contact us for pricing](/contact).

Already calling an LLM in Python? Six-week [AI Agent Engineering](/courses/ai-agent-engineering) is weekends only (**2.5 hours** each day). Two deployed projects: LangChain + LangGraph, and Google ADK. The live page does **not** print a start clock and does **not** name structured outputs as a week title; typed schemas and first tools are how you extend that stack. Confirm dates when you [contact us](/contact). More on the [blog](/blog).

## Frequently Asked Questions

### What is structured output in an LLM?

A provider feature that constrains the model’s completed answer to a JSON Schema (or a Pydantic/Zod type that compiles to one) so your app can parse fields instead of scraping prose. It is not the same as asking for JSON in the prompt.

### What is the difference between JSON mode and structured outputs?

JSON mode guarantees valid JSON. Structured outputs (OpenAI `json_schema`) additionally adhere to the schema you supply, for the supported subset. OpenAI recommends structured outputs when the model supports them. JSON mode still requires the word “JSON” in the conversation.

### Structured outputs vs function calling — which do I use?

Function calling is for tools your application will execute. Structured outputs are for the final payload you will parse. Use both when the agent must look something up and then return a typed object. See OpenAI’s and Gemini’s comparison tables.

### How do I use OpenAI structured outputs with Pydantic / JSON Schema?

Define a Pydantic `BaseModel`, then `responses.parse` with `text_format=YourModel`, or set Chat Completions `response_format` to `json_schema` with `strict: true`. Nested objects typically need `additionalProperties: false`. Check the live structured-outputs guide for the current model list.

### Does LangChain support structured output (`with_structured_output`)?

Yes. `model.with_structured_output(YourModel)` on a chat model, and `create_agent(..., response_format=YourModel)` on an agent. Methods include `json_schema`, `function_calling`, and `json_mode`. Pydantic classes are validated; TypedDict is not.

### Do Claude and Gemini support structured outputs?

Yes. Claude: `output_config.format` with `type: "json_schema"`. Gemini: `response_format` with JSON mime type plus a schema. Field names differ; the idea does not. Always validate values in your application.

### Do I still need to validate JSON if the API constrains the schema?

Yes. OpenAI still requires you to handle refusals, truncation, and API errors, and to enforce business rules the schema cannot express. Gemini does not enforce every JSON Schema keyword. Anthropic documents rare mismatches. Validate enums, ranges, and PII in your code.

### Should a working professional in the US or Canada learn structured outputs?

Yes if you ship anything that another system must parse — which is most agent work. Learn it after basic prompting and before a multi-tool graph. Monk’s path is weekends, Eastern time. Contact us for pricing. More guides on the blog.

## Treat structured output as a type, not a prompt trick.

The useful unit is one Pydantic model you can parse on the first try, then a tool only when the model must *do* something.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering), and [MLOps & GenAI](/courses/mlops-genai). More guides on the [blog](/blog).
