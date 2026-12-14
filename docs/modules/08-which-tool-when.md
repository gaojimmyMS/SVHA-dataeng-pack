---
title: "Module 8: Which tool when"
description: Choose a tool for test design, execution or investigation without confusing permissions and evidence.
---
# Module 8: Which tool when

**Focus:** use the smallest toolchain that keeps the task understandable and reviewable.

## Choose the surface for the work

| Surface or capability | Useful for | Boundary to remember |
|---|---|---|
| VS Code | Debugging a single test and inspecting fixtures | Editor state and permissions do not automatically transfer to another client |
| Copilot CLI | Focused test runs and comparison of sanitised results | Check the working directory, branch, target and allowed commands |
| Copilot app | Case design, coverage review and failure triage in separate sessions | Confirm checkout isolation, models and tool availability |
| Custom instructions, agents and skills | Reusable team rules and narrow specialist workflows | Discovery, supported tools and invocation differ by client (verify) |
| Approved connector | Retrieve context from a specific external system | Authentication, scope and read/write permissions remain explicit |
| Automation | A repeated, bounded check with an agreed owner | Schedule, execution location and activation need deliberate approval |
| HTML dashboard | A visual summary of labelled data and evidence | A rendered artifact is not a built-in analytics service or a live source |

## Connectors are optional

Use a connector only for an actual missing source or action. Existing repository files may already provide the answer. Microsoft 365 or Azure DevOps access must be approved and configured; this pack does not install either integration.

Start with a narrow read. Confirm the source and what may leave it; do not publish internal document content to a public page. A connected account does not grant permission to send messages, update work items or change access.

## Automations need ownership

A useful review-only automation might summarise changed files and failing checks. Its scope should identify the repository, trigger/schedule, output destination, allowed reads and explicit prohibition on writes or merging.

Review a proposed configuration before enabling it. Check the installed app's available automation controls (verify); a prepared, disabled configuration is enough to explain the concept.

## Dashboards need honest labels

For a public illustration, use synthetic counts and mark them as synthetic. For a real private delivery dashboard, preserve the source timestamps and links within the approved access boundary.

Do not present static data as live, fabricated usage as telemetry, or an HTML artifact as an app feature that every installation includes.

## Practise: choose the least access needed

Choose a tool and explain what it can prove for three tasks: check visible feedback, compare model behaviour and critique a test. Decide whether any task needs a connector.

> Optional Copilot prompt: Propose the smallest toolset for these three local tasks. Challenge any unnecessary network access, write permissions or claims of integration coverage.

<details>
<summary>Self-check: can you stay offline?</summary>
<p>Yes. Use the local browser for feedback, Node for the model and a text editor for a manual review. Optional Copilot review needs approved access, but the exercise itself needs no connector. None of these checks proves a hosted service works.</p>
</details>

[Finish with the quiz](../before-the-session.md#final-quiz) | [Previous: module 7](07-work-items-and-playback.md) | [Harnesses and toolkits](../04-harness-and-toolkits.md) | [Module index](../index.md#modules-title)
