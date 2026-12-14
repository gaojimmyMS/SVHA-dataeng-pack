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

## Practise: write a hand-off

Read the [lab instructions](https://github.com/gaojimmyMS/ausunity-testeng-demo/blob/main/AGENTS.md). Replace "fix the failed save" with a prompt that lets another session reproduce the issue without removing the seeded defect. A ZIP has no Git history; record the download date instead.

> Optional Copilot prompt: Review my hand-off against AGENTS.md. Identify missing context and any request that changes the lab. Do not edit or execute.

<details>
<summary>Self-check: compare your scope</summary>
<p>Example: In the extracted demo, use Practice, reset to Sample, save 40 letters and reopen. Compare with AC1. Report the message and stored value separately. Do not edit the app, change mode or post results. Include the version and what you actually ran.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 1](01-setup-check.md) | [Harnesses and toolkits](../04-harness-and-toolkits.md) | [Next: module 3](03-plan-a-change.md)
