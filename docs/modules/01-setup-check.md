---
title: "Module 1: Setup check"
description: Establish app access and a known baseline before changing a test suite.
---
# Module 1: Setup check

**Focus:** distinguish Copilot access from test readiness. A signed-in app does not prove the runner can discover or execute a test.

## The baseline

| Area | Evidence to look for |
|---|---|
| Identity | Authorised GitHub account, required Copilot entitlement and repository access |
| Suite | Approved repository, runner configuration and one existing case with a known expected outcome |
| Local tools | Versions and focused commands documented by that repository |
| Workspace | Actual checkout path, current branch and uncommitted changes |
| Runtime | Isolated synthetic fixture, cleanup procedure and confirmed mock or non-production target |
| Baseline | Revision, selected test count, actual result and any existing failures before edits |

Check the runner selected the intended case. A command that exits successfully with zero cases is not a passing baseline. This pack supplies no runtime or service access.

## App orientation

Use Projects/repository grouping to find the intended code and a session to keep one task focused. Exact controls depend on the installed build (verify).

Start with Plan for unclear work. Interactive supports incremental implementation and review; approval prompts depend on permissions. Autopilot is for explicitly bounded work, not permission to bypass checks.

Supported Canvas panels can keep plans, previews and diffs alongside the conversation. A normal browser and terminal remain valid fallbacks.

## If something is unavailable

An approved pre-cloned repository can avoid a clone delay. If the suite supports mocks, label those results separately and mark unavailable integration checks as blocked.

Do not install an unapproved connector or change shared environment settings to work around an access issue.

## Practise: establish a baseline

In the [practice lab](../before-the-session.md), reset Practice, save 20 letters, reopen and reset again. Record each value. No runner or Copilot account is needed for this check.

> Optional Copilot prompt: Given a fresh profile called Sample and a valid 20-letter change, describe a baseline that checks both saving and isolation. Do not run anything.

<details>
<summary>Self-check: what should the next case inherit?</summary>
<p>Reopen shows 20 letters. Reset restores <code>Sample</code>. Record the mode, date and result. The next case must not inherit 20 letters. A normal save does not verify either limit.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Install and sign in](../01-install.md) | [Projects and sessions](../02-projects-and-sessions.md) | [Next: module 2](02-repository-context.md)
