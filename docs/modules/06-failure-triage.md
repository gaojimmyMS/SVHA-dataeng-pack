---
title: "Module 6: Triage failed tests"
description: Investigate CI failures and intermittent results without hiding the first failure.
---
# Module 6: Triage failed tests

## Preserve the first observation

Identify the revision, job, test, environment and dependency mode. Locate the earliest mismatch, not just the final timeout. Separate setup, assertion and cleanup failures. Keep raw artefacts in their approved location; share only a sanitised account.

**Illustration, not a run:** AC1-max shows a success banner, but reopening returns `Sample` instead of 40 `A` characters. A retry passes. Neither result explains the difference.

## Test competing explanations

| Hypothesis | Discriminating check |
|---|---|
| Product did not persist the change | Compare the completed save with an independent fresh read in the approved test environment |
| Test asserted too early | Compare the assertion time with completion of the profile read |
| Parallel cases shared a fixture | Compare isolated and parallel runs with distinct synthetic profiles |
| Environment or mock differed | Compare build, configuration and dependency mode with the last passing run |

Keep the revision fixed and vary one factor at a time. Record each attempt separately. If the environment is unavailable, mark the reproduction blocked. A local mock pass does not resolve an integration failure.

## Decide what to report

Document the impact, evidence for and against each explanation, unresolved risk and next owner. Use the `failure-triage` skill for a read-only draft. Do not raise retry limits, skip the case or weaken assertions to turn a job green. Follow the team's review process for any quarantine decision.

This pack's Pages workflow publishes documentation only. Inspect the target suite's own pipeline for test evidence.

## Practise: distinguish a retry from a comparison

Unlike the intermittent illustration above, the practice defect is deterministic. Reset and repeat length 40 twice in Practice, then once in Reference. Keep the same browser and steps. Label each attempt and write one thing you still cannot conclude.

> Optional Copilot prompt: Classify my three observations as first attempt, retry or comparison. Separate evidence from hypotheses. Do not change code or recommend automatic retries.

<details>
<summary>Self-check: is this flaky?</summary>
<p>Practice reopens with Sample on both attempts. Reference reopens with 40 letters. The third attempt changed mode. These results show a reproducible difference, not intermittency or a live service failure.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 5](05-review-a-pull-request.md) | [Guardrails](../05-guardrails-and-tokens.md) | [Next: module 7](07-work-items-and-playback.md)
