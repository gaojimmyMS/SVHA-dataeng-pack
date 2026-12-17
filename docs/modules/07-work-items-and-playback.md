---
title: "Module 7: Lineage, data contracts and hand-off"
description: Connect a reproducible data defect, its lineage, reconciliation evidence and outstanding risks to the original requirement.
---
# Module 7: Lineage, data contracts and hand-off

**Focus:** give the next person enough information to reproduce the shortfall, trace it through the layers and assess its impact.

## Choose the system of record

Confirm which work item owns scope, acceptance criteria and status. If your team uses both GitHub Issues and Azure DevOps, cross-reference approved items within their access boundaries.

Do not assume automatic two-way synchronisation or create a second backlog just for an agent.

## A durable hand-off

| Record | Keep |
|---|---|
| Issue | Accepted behaviour, exclusions, data owner and unresolved decisions |
| Data contract | Columns, types, grain, business key, freshness and who agreed them |
| Lineage | Source → bronze → silver → gold, with the transform and watermark at each step |
| Branch and PR | Work-item reference, reviewed changes and remaining risks |
| Checks | Check IDs, commands, revision, environment, row counts and pass/fail/blocked/not-run status |
| Defect | Synthetic preconditions, expected versus actual counts, impact, first observation and later comparisons |
| Next step | A specific blocker or follow-up, not a vague claim of completion |

An approved Azure DevOps connector may help retrieve context, but supported operations, authentication and permissions require checking (verify). Manual linking is a valid fallback; a read connection does not authorise status updates.

## Example defect draft

**Illustration only — late-arriving admissions missing from `gold_daily_admissions`.** Lineage: `admissions_batch2.csv` → bronze (A1009 present) → silver (A1009 absent) → gold (2026-03-01 Ward B under-counted). Expected 9 silver rows; observed 7 with exit code 0. Reconciliation: R1 and R2 fail, R3–R6 pass. Impact: daily admission counts for a ward and date are understated with no failure signal. Revision and environment are unknown. Confirm against the source before assigning a cause.

For a real hand-off, attach approved evidence and identify who will retest the fix. Keep unexecuted checks and residual risk visible.

Record model and usage information only where exposed and allowed. Do not estimate tokens or invent a cost saving from an unavailable metric. Label prepared examples separately from observed results.

## Sharing safely

Use synthetic tokens and a reviewed summary. Keep patient identifiers, clinical, health and financial data, internal URLs, private work-item contents, raw logs and credentials out of this pack and any public dashboard.

## Practise: hand off the dropped admissions

Use your module 4 and 6 notes to write a local defect draft. Include the download date, mode, commands, counts per layer, failed checks, impact and one untested risk. If using the worked example, label it illustrative. Do not publish the exercise.

> Optional Copilot prompt: Rewrite my synthetic reconciliation results as a reproducible data defect with source-to-gold lineage. Preserve each attempt, label the comparison and list missing evidence. Do not invent a cause or post anything.

<details>
<summary>Self-check: could another person reproduce it?</summary>
<p>Check for Practice mode, both batches, <code>python reconcile.py practice</code>, R1 and R2 failing, 7 versus 9 silver rows, A1009 missing and A1004/A1005 merged, and Ward B 2026-03-01 showing 2 instead of 4. Name a gap such as rerun behaviour (AC3) or Lakehouse behaviour, which the local model cannot test.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 6](06-failure-triage.md) | [Guardrails and tokens](../05-guardrails-and-tokens.md) | [Next: module 8](08-which-tool-when.md)
