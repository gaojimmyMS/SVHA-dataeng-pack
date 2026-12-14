---
title: "Module 2: Repository context and client hand-offs"
description: Reuse instructions, agents and skills across VS Code, CLI and the Copilot app.
---
# Module 2: Repository context and client hand-offs

**Focus:** carry the code and its rules between surfaces without assuming conversation history or permissions move with them.

## Context belongs with the code

| Layer | Test engineer's responsibility |
|---|---|
| `AGENTS.md` | Keep the repository brief, safe boundaries and definition of done accurate |
| Copilot instructions | Preserve shared conventions and match path-scoped rules to the actual tree |
| Custom agents | Give specialised roles a narrow purpose; keep a review agent read-only |
| Skills | Bring the complete skill folder and confirm its required tools are available |
| Prompt templates | Check client support; pasting the body with explicit inputs is a fallback |

Customising an agent does not grant access to new systems. Tool authentication and approvals remain separate.

## VS Code / CLI to app

The [cross-client guide](../00-bring-your-customisations.md) contains the checkout checks and selective import checklist. Compare the repository path, branch and diff before continuing a task.

A separate worktree can share the repository history without sharing uncommitted changes. Transfer reviewed commits deliberately; do not make competing agents edit the same checkout.

## A useful hand-off record

Keep the criterion, branch/commit, test selector, fixture, dependency mode, baseline result and unresolved questions together. State which outputs are prepared rather than freshly generated.

Source files and version-controlled rules are reusable where supported. Chats, active agent state, running terminals, personal settings, connector credentials and approvals do not automatically follow.

## Customise without replacing team conventions

Merge the relevant example into the application's existing files, check `applyTo` globs, and inspect what the client actually discovers (verify). HVE Core and Awesome Copilot are optional sources, not a required installation step.

[Previous: module 1](01-setup-check.md) | [Harnesses and toolkits](../04-harness-and-toolkits.md) | [Next: module 3](03-plan-a-change.md)
