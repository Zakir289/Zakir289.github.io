---
title: "Compass — RAG assistant for platform developers"
description: "A developer assistant that answers questions about complex components and micro-frontend widget integration, grounded in the team's Storybook docs."
company: "Sberbank"
period: "2025 – Present"
role: "Designed and built the pipeline"
impact: "Used by 80% of developers"
tech:
  [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "PostgreSQL (pgvector)",
    "Re-ranking",
    "Guardrails",
    "CI evals",
  ]
featured: true
order: 1
---

## The problem

Our platform has a large shared component library and 30+ micro-frontends. Developers kept asking the same questions — how to wire a widget into the shell, which props a complex component expects, how permissions gate a module. The answers existed in Storybook, but finding them took time and pulled platform engineers away from their own work.

## What I built

Compass is a Python (FastAPI) service that answers these questions with citations back to the Storybook pages it used.

- **Ingestion** — Storybook docs are chunked and embedded into PostgreSQL with pgvector.
- **Retrieval** — hybrid search (vector + keyword) followed by a re-ranking step, so exact component and prop names are not lost to semantic search.
- **Orchestration** — LangChain and LangGraph handle the retrieve → answer → cite flow.
- **Guardrails** — the assistant stays inside platform topics and refuses to guess when retrieval finds nothing relevant.
- **Evals in CI** — a question set runs on every change, so retrieval or prompt changes cannot silently make answers worse.

## Result

Compass is now used by 80% of the platform's developers, and usage is still growing.

<!-- TODO: add an architecture diagram or a screenshot (with any internal details removed). -->
