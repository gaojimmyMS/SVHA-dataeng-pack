---
title: "Module 1: Setup check — app access vs. pipeline readiness"
description: Establish Copilot access and a known-good pipeline baseline before changing a data transform.
---
# Module 1: Setup check — app access vs. pipeline readiness

**Focus:** distinguish Copilot access from pipeline readiness. A signed-in app does not prove you can read the source data, run the transform or reproduce a known result.

## The baseline

| Area | Evidence to look for |
|---|---|
| Identity | Authorised GitHub account, required Copilot entitlement and repository access |
| Lab runtime | Python 3.10+ and the extracted lab data; no package installation or cloud access needed |
| Known-good run | One documented command with a known expected outcome, run before any edit |
| Workspace | Actual checkout path, current branch and uncommitted changes |
| Platform (real team) | Microsoft Fabric workspace access, a non-production Lakehouse and Git integration for the workspace (verify) |
| Baseline record | Revision, input batches, row counts per layer, exit code and any existing failures |

A job that exits 0 is not a passing baseline. Check that it read the intended input and produced the expected counts. This pack supplies no Fabric capacity, Lakehouse or service access.

## App orientation

Use Projects/repository grouping to find the intended code and a session to keep one task focused. Exact controls depend on the installed build (verify).

Start with Plan for unclear work. Interactive supports incremental implementation and review; approval prompts depend on permissions. Autopilot is for explicitly bounded work, not permission to bypass checks.

Supported Canvas panels can keep plans, previews and diffs alongside the conversation. A normal editor and terminal remain valid fallbacks.

## If something is unavailable

An approved pre-cloned repository or the lab ZIP can avoid a clone delay. If you cannot reach a Fabric workspace, label local results as local and mark Lakehouse checks as blocked.

Do not install an unapproved connector, use production data or change shared workspace settings to work around an access issue.

## Practise: establish a baseline

In the [practice lab](../before-the-session.md), run `python --version`, then `python pipeline.py reference`. Record the silver row count, the gold table and the exit code. No Copilot account is needed for this check.

> Optional Copilot prompt: Given the two synthetic admission batches in this lab, describe a baseline record that would let someone else confirm the same run. Do not run or edit anything.

<details>
<summary>Self-check: what does a known-good run look like?</summary>
<p>Python reports 3.10 or later. Reference prints <code>Load complete: 9 silver rows</code>; gold for 2026-03-01 shows Ward A 2, Ward B 4, Ward C 1, and 2026-03-02 shows Ward A 1, Ward C 1. The exit code is 0. Record the download date and mode. This proves the local model runs; it says nothing about a Fabric Lakehouse.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Install and sign in](../01-install.md) | [Projects and sessions](../02-projects-and-sessions.md) | [Next: module 2](02-repository-context.md)
