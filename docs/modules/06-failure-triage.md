---
title: "Module 6: Triage a failed or late load"
description: Investigate a failed, late or incomplete load without hiding the first observation.
---
# Module 6: Triage a failed or late load

## Preserve the first observation

Identify the revision, pipeline or notebook run, input batch, watermark value, environment and row counts per layer. Locate the earliest layer where counts diverge from the source, not just the final symptom. Keep raw run logs in their approved location; share only a sanitised account with no patient identifiers.

**Illustration, not a live incident:** the load reports `Load complete: 7 silver rows` and exits 0. A downstream report shows 2 admissions for Ward B on 2026-03-01, where the source suggests 4. Gold equals silver, so the internal consistency check passes. The pipeline "succeeded", but the numbers dropped.

## Facts versus hypotheses

Facts: exit code 0; 7 silver rows; bronze holds 9 distinct `admission_id` values. Everything else is a hypothesis until a check discriminates.

| Hypothesis | Discriminating check |
|---|---|
| Late-arriving rows were filtered out | Compare batch 2 `admission_id` values in bronze with silver; inspect which column the watermark uses |
| Deduplication merged distinct admissions | Compare distinct bronze `admission_id` count with silver rows; look for one patient with two admissions on one day |
| Source landed fewer rows | Count rows in the landed files or bronze table for that batch |
| Load ran against the wrong batch or environment | Compare the run's input path, `loaded_at` values and workspace with the last good run (verify) |

Keep the revision and input fixed and vary one factor at a time. Record each attempt separately. If the Lakehouse is unavailable, mark the reproduction blocked. A local pass does not resolve a platform failure.

## Decide what to report

Document the impact, evidence for and against each explanation, unresolved risk and next owner. Use the `pipeline-failure-triage` skill for a read-only draft. Do not loosen reconciliation thresholds, skip a check or backfill manually to turn a run green. Follow the team's review process for any reprocessing decision.

This pack's Pages workflow publishes documentation only. Inspect the target pipeline's own runs for data evidence.

## Practise: distinguish a retry from a comparison

The lab defects are deterministic. Run `python reconcile.py practice` twice, then `python reconcile.py reference` once, in the [extracted lab](../before-the-session.md). Label each attempt and write one thing you still cannot conclude. Without Python, use [Check your results](../before-the-session.md#check-your-results) instead.

> Optional Copilot prompt: Classify my three observations as first attempt, retry or comparison. Separate facts from hypotheses. Do not change code or recommend automatic retries.

<details>
<summary>Self-check: is this flaky?</summary>
<p>No. Practice fails R1 and R2 on both attempts (4/6, exit 1). Reference passes 6/6. Switching Practice to Reference is a change of implementation, not a retry, so it shows a reproducible difference between two watermark and dedup designs. It does not show what a Fabric pipeline or real source would do.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 5](05-review-a-pull-request.md) | [Guardrails](../05-guardrails-and-tokens.md) | [Next: module 7](07-work-items-and-playback.md)
