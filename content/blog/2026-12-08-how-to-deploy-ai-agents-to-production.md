---
title: "How to Deploy AI Agents to Production: LangGraph, Evals, and a Live URL"
slug: "2026-12-08-how-to-deploy-ai-agents-to-production"
description: "How to deploy AI agents to production with LangGraph, evals, and a live URL you can put on a US or Canada resume."
date: "2026-12-08"
tags: ["AI Agents", "LangGraph", "Deployment", "Evals", "Career"]
author: "Showmik Bose"
---

A notebook that "sometimes works" is not a resume line. **How to deploy AI agents to production** is the gap between a LangGraph demo on your laptop and a URL a hiring manager in Maryland, Texas, Ontario, or Alberta can click. This guide is for United States and Canada learners only (USD/CAD, Eastern time). It is not a classical ML serving tutorial — that is [how to deploy machine learning models to production](/blog/2026-10-27-how-to-deploy-machine-learning-models-production). Monk Technologies tuition is not listed; [contact us for pricing](/contact).

Primers: [what AI agents are](/blog/2026-10-23-what-are-ai-agents-how-they-work), [what LangChain is](/blog/2026-10-29-what-is-langchain-why-use-it), [what an agentic AI course syllabus should include](/blog/2026-12-05-agentic-ai-course-syllabus).

## How to Deploy AI Agents to Production (Not Just an ML Model)

A scikit-learn endpoint is a request in, a prediction out. **Deploy AI agents in production** is a loop: plan, call tools, write state, maybe wait for a human, resume after a crash. Wrap `graph.invoke` with no checkpointer and the first timeout looks like a hang; the next deploy wipes the thread.

For a portfolio, treat "production" the way [LangChain's Cloud docs](https://docs.langchain.com/langsmith/deploy-to-cloud-overview) treat an Agent Server: a versioned graph, persisted threads, and an address you can call. You do not need a canary. You do need:

1. A **LangGraph** agent with at least two tools and a hard step ceiling.
2. **Evals** on a golden set you rerun after every prompt change.
3. A **live URL** plus a README a recruiter can follow without a screenshare.

Monk is **online only**. There is no US or Canadian campus — only the repo, the traces, and the URL.

## Build a LangGraph Agent Worth Deploying

To **deploy a LangGraph agent**, the graph has to be a package, not a cell. [LangSmith application structure](https://docs.langchain.com/langsmith/application-structure) is the contract: `langgraph.json`, a dependency file, and env vars that never land in git.

```json
{
  "dependencies": ["."],
  "graphs": {
    "research_agent": "./my_agent/agent.py:graph"
  },
  "env": "./.env"
}
```

Keep the graph small enough to explain on a call: typed state (messages, goal, draft), two tools (search plus a stub `send_report` that logs instead of emailing), a router with a step cap, and a Postgres or Redis checkpointer. In-memory is fine for `langgraph dev`, not for a URL.

[LangChain Academy's Introduction to LangGraph](https://academy.langchain.com/courses/intro-to-langgraph) is **free** (55 lessons, 6 hours of video). Module 6 is Deployment. LangGraph is MIT-licensed open source, per that FAQ. The academy research assistant is close to Project 1 on Monk's [AI Agent Engineering](/courses/ai-agent-engineering) course (LangGraph research/workflow agent plus a Google ADK support agent). If you have never called an LLM from Python, take [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering) first (part of the two-month [MLOps & GenAI](/courses/mlops-genai) programme). Do not paste employer data into a personal API key.

## How to Evaluate AI Agents (LangSmith Evals)

**How to evaluate AI agents** is not "I tried five prompts." [LangSmith Evaluation](https://docs.langchain.com/langsmith/evaluation) splits **offline** datasets (before you ship) from **online** scores on live traces. Sign-up on that page is **no credit card required**. Tracing volume follows your [LangSmith plan](https://www.langchain.com/pricing): Developer is **$0 / seat** with 5k base traces/month; Plus is **$39 USD / seat / month** (about **$55.53 CAD** at the [Bank of Canada](https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/) rate of **1.4239 CAD per USD** on **7 December 2026**, the latest published business-day rate as of 8 December 2026). LLM provider usage is a separate bill.

[LangChain's agent-eval write-up](https://docs.langchain.com/langsmith/evaluation-approaches) names three checks that belong in a README: **final response**, **single step** (right tool and arguments), and **trajectory** (sane tool sequence). A golden set of 15–30 cases is enough: happy path, missing tool input, out-of-scope request, one "must refuse." Wire them with [`Client.evaluate()`](https://docs.langchain.com/langsmith/evaluate-llm-application). Screenshot the experiment table.

Langfuse is a reasonable alternative if that is what your cohort traces into — Monk's agent course lists both Langsmith and Langfuse. The artifact is a rerunnable set, not a vibe.

## Deploy a LangGraph Agent to a Live URL

**LangGraph deployment** search is really "where does the HTTP URL live?" Four hosts, checked 8 December 2026:

| Host | What you ship | Official timeout / idle | Price on the live page |
| --- | --- | --- | --- |
| [LangSmith Cloud](https://docs.langchain.com/langsmith/deployment-quickstart) | `langgraph deploy`; Agent Server URL + Studio | Serverless scales to zero; Dedicated stays up ([overview](https://docs.langchain.com/langsmith/deploy-to-cloud-overview)) | Plus **$39 USD/seat/month**; **1 Small serverless Agent Server included**. Extra servers billed in LSU (**$1.00 USD** / LSU) on the [pricing page](https://www.langchain.com/pricing). |
| [Cloud Run](https://cloud.google.com/run/docs/quickstarts/deploy-container) | Docker FastAPI wrapper; listen on `PORT` | Default **5 minutes**, max **60 minutes** ([timeout docs](https://cloud.google.com/run/docs/configuring/request-timeout)) | [Free tier](https://cloud.google.com/run/pricing) (request-based, us-central1): **180,000 vCPU-seconds**, **360,000 GiB-seconds**, **2 million requests** / month. |
| [Render](https://render.com/docs/deploy-fastapi) | `uvicorn main:app --host 0.0.0.0 --port $PORT` | Free instances **spin down after 15 idle minutes** | Free: **750 instance hours**/month. Paid **from $7 USD/month** (~**$9.97 CAD** at 1.4239) on [Render's FastAPI page](https://render.com/hosting/fastapi). |
| [Vercel FastAPI](https://vercel.com/docs/frameworks/backend/fastapi) | The app becomes **one** Function | Hobby max **300 seconds**; Pro max 800s ([limits](https://vercel.com/docs/functions/limitations)) | **No Vercel dollar amount verified this run.** |

[LangChain's standalone Agent Server guide](https://docs.langchain.com/langsmith/deploy-standalone-server) is explicit: **do not run the full standalone Agent Server in serverless / scale-to-zero environments** (task loss). On Cloud Run or Render, wrap **your** compiled graph in FastAPI and persist checkpoints yourself. That matches the [r/LangChain thread on deploying without LangSmith](https://www.reddit.com/r/LangChain/comments/1ipbcd3/how_to_deploy_langgraph_agent_without_langsmith/): LangSmith is tracing, not a runtime requirement.

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class RunIn(BaseModel):
    thread_id: str
    message: str

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/run")
def run(body: RunIn):
    result = graph.invoke(
        {"messages": [("user", body.message)]},
        config={"configurable": {"thread_id": body.thread_id}},
    )
    return {"messages": result["messages"][-1].content}
```

Put secrets in the host's env panel. For long research runs on Cloud Run, do not hold one HTTP request open for the whole graph — [r/AI_Agents reports](https://www.reddit.com/r/AI_Agents/comments/1ricz9m/how_are_you_deploying_langchainlanggraph_agents/) the timeout killing the job; accept, checkpoint, poll. Vercel is fine for a short demo; the Hobby 300s cap is why people [split FastAPI from the UI](https://www.reddit.com/r/LangChain/comments/1qjxby3/my_production_architecture_for_langgraph/).

**How to deploy AI agents on cloud** for a resume is the smallest public URL: Render free, Cloud Run free tier, or the included Small serverless server on LangSmith Plus. Always-on Render at **$7 USD/month** is optional if you are tired of cold starts.

## What Makes a Deployed AI Agent Resume-Worthy

An **AI agent engineer resume** line that survives a screen looks like this:

> LangGraph research agent (search + structured report), FastAPI on Cloud Run, 24-case LangSmith eval, public demo: `https://…`

Put four things in the GitHub README: the problem (who it helps, what it must not do); architecture (graph, tools, checkpointer, host); **eval results** (dataset size, pass rate, date, experiment link — if 18/24 passed, write 18/24); and how to run the demo (`GET /health`, one `curl` for `/run`, the live URL). Add a 90-second script: happy path, then a refusal. Same bar as week 4 of [AI Agent Engineering](/courses/ai-agent-engineering): both projects live, documented, interview-ready.

## Deploy AI Agents for Free (and When a Cohort Helps)

**Deploy AI agents for free** is a real Suggest query. A path with no tuition invoice: LangChain Academy (**free**), LangSmith Developer (**$0 / seat**, 5k traces), Render free or Cloud Run free tier. You still pay the model API, and you still supply the deadline.

Join a live cohort if you have unfinished playlists and no URL. Monk's [AI Agent Engineering](/courses/ai-agent-engineering) is **six weeks, weekends only** (Saturday and Sunday, **2.5 hours each**). The published outcome is **two live deployed URLs**, with both projects live by week 4. The page does **not** print a start clock — confirm the time when you [contact us](/contact). If you need prompting and RAG before the graph, the beginner-friendly track is [MLOps & GenAI](/courses/mlops-genai): Saturday + Sunday, **7:00–9:00 AM EST**, **4 hours/week**, two months. [Contact us for pricing](/contact).

## Frequently Asked Questions

### How do I deploy AI agents to production?

Ship a versioned graph behind HTTP, persist thread state, run a golden eval set, and publish a URL. For a portfolio, LangSmith Cloud (`langgraph deploy`) or FastAPI on Cloud Run / Render is enough.

### How do I deploy a LangGraph agent without LangSmith?

Wrap the compiled graph in FastAPI, checkpoint to Postgres or Redis, deploy the container. LangSmith is observability, not the runtime ([r/LangChain thread](https://www.reddit.com/r/LangChain/comments/1ipbcd3/how_to_deploy_langgraph_agent_without_langsmith/)). Do not run LangChain's full standalone Agent Server on scale-to-zero serverless.

### How do I evaluate AI agents before I put them on my resume?

Build a 15–30 example dataset. Score final answers, tool choice, and trajectory with [LangSmith `evaluate()`](https://docs.langchain.com/langsmith/evaluate-llm-application). Screenshot the experiment. Link it from the README.

### Can I deploy AI agents for free?

The graph library, LangChain Academy, LangSmith Developer traces, Render's free web service, and Cloud Run's free tier are free as listed on those pages. Model APIs are not. Cold starts on free Render (15-minute spin-down) are expected.

### Should I deploy LangGraph on Vercel, Cloud Run, Render, or LangSmith Cloud?

LangSmith Cloud if you want Agent Server + Studio and are on Plus. Cloud Run or Render if you own a FastAPI wrapper and a database. Vercel is fine for a short demo; Hobby functions stop at **300 seconds**.

### What makes an AI agent resume-worthy for US and Canada hiring?

A public URL, a README with architecture and eval numbers, and a demo you can run live. Certificates without a clickable agent are weaker.

### How is deploying an AI agent different from deploying an ML model?

A model endpoint is usually stateless. An agent is a stateful loop with tools, timeouts, and approvals. Use the [ML model deploy guide](/blog/2026-10-27-how-to-deploy-machine-learning-models-production) for containers and REST; use this page for graphs, evals, and threads.

### How do I get a live URL for a LangGraph agent?

`langgraph deploy` (Plus) gives an Agent Server URL. Otherwise deploy FastAPI and copy the `*.run.app` or `*.onrender.com` host. Link `/health` in the README so the recruiter sees a 200 before they POST.

## Ship the URL, then the bullet

**How to deploy AI agents to production** is a graph, a dataset, and a host with a hostname. Put those three on GitHub. Then write the resume line.

[Contact us for pricing](/contact) and weekend dates for [AI Agent Engineering](/courses/ai-agent-engineering), [MLOps & GenAI](/courses/mlops-genai), and [Generative AI & Prompt Engineering](/courses/generative-ai-prompt-engineering). More guides on the [blog](/blog).
