---
title: "Module 5: Review a pipeline PR"
description: Review a pipeline change for schema drift, idempotency, late data, keys, sensitive columns, cost and evidence.
---
# Module 5: Review a pipeline PR

**Focus:** review what changed and the evidence behind it, not how persuasive the agent's summary sounds.

## A useful PR description

Link the work item and identify the intended behaviour, scope, design choices (grain, key, watermark), checks actually run with their counts, and known gaps. "The job succeeded" is not evidence that the data is complete.

If work happened in an isolated checkout, confirm the intended branch and commit reached the PR.

## Data engineering review

| Area | Questions |
|---|---|
| Schema drift | Are added, renamed or retyped columns handled explicitly and agreed with the data contract? |
| Idempotency | Does rerunning a batch leave silver and gold unchanged? Are writes merge/overwrite rather than blind appends? |
| Watermark and late data | Is the watermark on load time, not event time? What happens to rows that arrive late? |
| Grain and keys | Is the business key unique at the stated grain? Could deduplication merge distinct facts? |
| Sensitive columns | Are identifiers, clinical or financial fields excluded, masked or access-controlled? Are fixtures synthetic? |
| Capacity and cost | Does the change force full scans, wide shuffles or unbounded reprocessing in Fabric capacity (verify)? |
| Evidence | Which commands, environment and row counts actually ran? Was reconciliation against the source included? |

## Agent review is input, not approval

The example `pipeline-reviewer` and `data-contract-checker` agents are read-only roles. Discovery and available tools vary by client. Findings still need human judgement, and fixes belong in a separate editing session.

Human review, branch protection and required Actions checks apply to AI-assisted changes just as they do to manual changes. Fabric deployment pipelines and workspace Git integration have their own approval steps (verify).

## Practise: review a proposed change

Review this fictional diff as if it were a pull request. It resembles the lab's Practice mode, not SVHA code. Write review comments for each issue. No GitHub account is needed.

```python
# Incremental load for batch 2
watermark = max(r["admitted_at"] for r in silver)
new_rows = [r for r in batch2 if r["admitted_at"] > watermark]
# Deduplicate
seen, deduped = set(), []
for r in silver + new_rows:
    key = (r["patient_ref"], r["admitted_at"][:10])
    if key not in seen:
        seen.add(key); deduped.append(r)
```

PR description: "Incremental load added. Job ran successfully."

> Optional Copilot prompt: Review this diff against AC1–AC3 in module 3. Name each defect, the synthetic row that exposes it and the evidence missing from the PR. Do not edit files.

<details>
<summary>Self-check: what should the review find?</summary>
<p>1. The watermark uses <code>admitted_at</code>, so late-arriving A1009 (admitted 2026-03-01T16:30, before the 21:10 watermark) is dropped — breaks AC1. 2. The dedup key is patient plus date, merging A1004 and A1005 — breaks AC2; use <code>admission_id</code> and keep the latest <code>loaded_at</code>. 3. "Ran successfully" is not evidence: ask for silver/gold counts and a reconciliation against bronze. Rerun behaviour (AC3) is also unstated.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 4](04-build-and-test.md) | [Guardrails](../05-guardrails-and-tokens.md) | [Next: module 6](06-failure-triage.md)
