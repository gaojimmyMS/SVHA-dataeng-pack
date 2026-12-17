---
title: "Module 2: Repository context and client hand-offs"
description: Reuse instructions, agents, prompts and skills for data pipelines across VS Code, Copilot CLI and the Copilot app.
---
# Module 2: Repository context and client hand-offs

**Focus:** carry the code and its rules between surfaces without assuming conversation history, data access or permissions move with them.

## Context belongs with the code

| Layer | Data engineer's responsibility |
|---|---|
| `AGENTS.md` | Keep the repository brief, data boundaries (synthetic or non-production only) and definition of done accurate |
| Path-scoped instructions | Match `data-pipelines.instructions.md` to notebooks and transforms, and `data-contracts.instructions.md` to schemas and SQL, using the actual tree |
| Custom agents | `pipeline-author` edits within scope; `pipeline-reviewer` and `data-contract-checker` stay read-only |
| Prompt templates | `plan-pipeline-change` and `write-data-tests`; check client support, or paste the body with explicit inputs |
| Skills | Bring the complete `pipeline-failure-triage` folder and confirm its required tools are available |

Customising an agent does not grant access to a Fabric workspace, Lakehouse or source system. Tool authentication and approvals remain separate.

## VS Code / CLI to app

The [cross-client guide](../00-bring-your-customisations.md) contains the checkout checks and selective import checklist. Compare the repository path, branch and diff before continuing a task.

A separate worktree can share the repository history without sharing uncommitted changes. Transfer reviewed commits deliberately; do not make competing agents edit the same notebook or transform.

## A useful hand-off record

Keep the requirement, branch/commit, input batches, mode, command, baseline counts, reconciliation result and unresolved questions together. State which outputs are prepared rather than freshly generated.

Source files and version-controlled rules are reusable where supported. Chats, active agent state, running terminals, notebook sessions, personal settings, connector credentials and approvals do not automatically follow.

## Customise without replacing team conventions

Merge the relevant example into the repository's existing files, check `applyTo` globs (for example notebooks, `*.py` and `*.sql`), and inspect what the client actually discovers (verify). HVE Core and Awesome Copilot are optional sources, not a required installation step.

## Practise: write a hand-off

Read the [lab instructions](https://github.com/gaojimmyMS/svha-dataeng-demo/blob/main/AGENTS.md). Replace "fix the missing admissions" with a prompt that lets another session reproduce the shortfall without removing the seeded defects. A ZIP has no Git history; record the download date instead.

> Optional Copilot prompt: Review my hand-off against AGENTS.md. Identify missing context and any request that changes the lab. Do not edit or execute.

<details>
<summary>Self-check: compare your scope</summary>
<p>Example: In the extracted lab, run <code>python pipeline.py practice</code> and <code>python reconcile.py practice</code>. Compare silver rows and gold counts with the reference baseline. Report the exit codes and failed checks separately. Do not edit <code>pipeline.py</code>, switch modes to make checks pass or post results. Include the download date and what you actually ran.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 1](01-setup-check.md) | [Harnesses and toolkits](../04-harness-and-toolkits.md) | [Next: module 3](03-plan-a-change.md)
