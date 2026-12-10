---
title: "Micro-frontend platform shell"
description: "The runtime shell that loads 30+ micro-frontends with Webpack Module Federation, with config-driven routing, permission-gated modules and a shared toast and error SDK."
company: "Sberbank"
period: "2025 – Present"
role: "Platform team"
impact: "30+ micro-frontends on one shell"
tech:
  [
    "Webpack Module Federation",
    "React",
    "TypeScript",
    "Micro-frontend architecture",
  ]
featured: true
order: 3
---

## The problem

A large banking application built by many teams needs one place where everything comes together: routing, permissions, shared UI and error handling. Without that, every team re-implements the same plumbing and the user experience drifts.

## What I built

- **Runtime loading** — the shell loads 30+ micro-frontends at runtime with Webpack Module Federation, so teams deploy independently.
- **Config-driven routing** — adding a module is a configuration change, not a shell release.
- **Permission-gated modules** — a user only loads the modules they are allowed to use.
- **Shared SDK** — a toast and error SDK gives every module the same notifications and error handling.

Alongside the shell, the platform team owns the shared UI component library used by every micro-frontend, including a charting wrapper library I built.

## Result

30+ micro-frontends run on the shell, and it also hosts cross-cutting features such as the Hermes assistant.
