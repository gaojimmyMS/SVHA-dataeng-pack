---
title: "Module 8: Which tool when"
description: Choose a tool for pipeline design, execution or investigation without confusing permissions and evidence.
---
# Module 8: Which tool when

**Focus:** use the smallest toolchain that keeps the task understandable and reviewable.

## Choose the surface for the work

| Surface or capability | Useful for | Boundary to keep in mind |
|---|---|---|
| VS Code | Editing transforms, debugging one test and inspecting synthetic fixtures | Editor state and permissions do not automatically transfer to another client |
| Copilot CLI | Focused test and reconciliation runs, comparing sanitised counts | Check the working directory, branch, target data and allowed commands |
| Copilot app | Planning, PR review and failure triage in separate sessions | Confirm checkout isolation, models and tool availability |
| Fabric notebooks | PySpark or Spark SQL against a non-production Lakehouse | Workspace roles and capacity govern what runs; a notebook pass is not a reviewed change (verify) |
| Fabric Git integration and deployment pipelines | Versioning workspace items and promoting dev → test → prod | Promotion needs its own approvals; supported item types vary (verify) |
| Custom instructions, agents and skills | Reusable team rules and narrow specialist workflows | Discovery, supported tools and invocation differ by client (verify) |
| Approved MCP server | Azure MCP, Microsoft Learn MCP or GitHub MCP for a specific missing source or action | Authentication, scope and read/write permissions remain explicit |
| Automation | A repeated, bounded check with an agreed owner | Schedule, execution location and activation need deliberate approval |
| HTML dashboard | A visual summary of labelled data and evidence | A rendered artifact is not a semantic model, a live source or a built-in analytics service |

## MCP servers are optional

Use an MCP server only for an actual missing source or action. Repository files and the lab README may already provide the answer. Microsoft Learn MCP can retrieve public documentation; Azure MCP and GitHub MCP reach real resources and must be approved and configured. This pack installs none of them.

Start with a narrow read. Confirm the source and what may leave it; never send patient data or internal content to a public page. A connected account does not grant permission to run pipelines, change workspaces or update work items.

## Automations need ownership

A useful review-only automation might summarise changed notebooks and failing reconciliation checks. Its scope should identify the repository, trigger/schedule, output destination, allowed reads and explicit prohibition on writes, deployments or merging.

Review a proposed configuration before enabling it. Check the installed app's available automation controls (verify); a prepared, disabled configuration is enough to explain the concept.

## Dashboards need honest labels

For a public illustration, use synthetic counts and mark them as synthetic. For a real private dashboard, preserve the source timestamps and links within the approved access boundary. Do not present static data as live, or an HTML artifact as an app feature that every installation includes.

## Practise: choose the least access needed

Choose a tool and explain what it can prove for three tasks: reconcile the lab batches, check a Fabric API detail in public documentation and critique the module 5 diff. Decide whether any task needs an MCP server.

> Optional Copilot prompt: Propose the smallest toolset for these three tasks. Challenge any unnecessary network access, write permissions or claims of platform coverage.

<details>
<summary>Self-check: can you stay offline?</summary>
<p>Mostly. Use Python for reconciliation and a text editor for the review. The documentation check needs a browser or, optionally, the read-only Microsoft Learn MCP; no Azure or GitHub write access is required. None of these checks proves a Fabric pipeline or Lakehouse works.</p>
</details>

[Finish with the quiz](../before-the-session.md#final-quiz) | [Previous: module 7](07-work-items-and-playback.md) | [Harnesses and toolkits](../04-harness-and-toolkits.md) | [Module index](../index.md#modules-title)
