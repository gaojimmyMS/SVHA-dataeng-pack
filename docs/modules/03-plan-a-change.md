---
title: "Module 3: Plan a pipeline change"
description: Translate a fictional admissions requirement into grain, keys, watermark, edge cases and open questions.
---
# Module 3: Plan a pipeline change

## Example requirement

This fictional example is not an SVHA system, dataset or business rule. Patient references are synthetic tokens. The gold table `gold_daily_admissions` counts admissions per admit date and ward.

**AC1:** Every admission landed in bronze, including late-arriving rows, appears exactly once in silver. **AC2:** Two distinct admissions for the same patient on the same day are counted separately. **AC3:** Rerunning a batch does not change the results.

## From requirement to design decisions

| Decision | Proposal | Why it matters |
|---|---|---|
| Grain | Silver: one row per admission. Gold: one row per (admit_date, ward) | A wrong grain silently merges or splits facts |
| Business key | `admission_id` | Patient plus date is not unique when a patient is readmitted |
| Watermark | `loaded_at` (when the row landed), not `admitted_at` | A late-arriving row has an old `admitted_at` and is skipped by an event-time watermark |
| Deduplication | On `admission_id`, keep the latest `loaded_at` | A resent row must not be counted twice |
| Idempotency | Rerun produces identical silver and gold | Retries after a failure must not double-count |

## Edge cases and checks

| Case | Synthetic example | Expected observation | Check layer |
|---|---|---|---|
| AC1-late | A1009 admitted 2026-03-01, landed in batch 2 | Present in silver; counted in 2026-03-01 Ward B | Unit test and reconciliation |
| AC1-resent | A1003 appears in both batches | One silver row | Data-quality assertion |
| AC2-readmit | A1004 and A1005, same patient and day | Two silver rows | Unit test |
| AC3-rerun | Run batch 2 twice | Silver and gold unchanged | Integration run in non-production |
| Totals | All landed admissions | Distinct bronze `admission_id` count equals silver rows | Reconciliation against source |

## Questions before building

Can a resent row carry corrected values, and which wins? How late can data arrive? Should a cancelled admission be removed or flagged? Is admit date local time? Ask the data owner before treating any answer as a pass condition.

In Plan mode, ask Copilot to map these cases to existing tests and identify uncovered risks. Review the mapping against assertions, not filenames. A proposed check is not an executed check.

## Practise: map the batches to the criteria

Open the two CSV files in the [practice lab](../before-the-session.md) (or read the data list there). For each AC, name the admission IDs that exercise it and predict the reference gold counts. Do not run anything yet.

> Optional Copilot prompt: Compare my AC mapping with the two synthetic batches. Which defect would pass a check that only compares gold totals with silver rows? Do not edit files.

<details>
<summary>Self-check: which rows matter?</summary>
<p>AC1: A1009 (late-arriving) and A1003 (resent). AC2: A1004 and A1005 (P-004, both 2026-03-01 Ward B). AC3: rerun of batch 2, which the static lab cannot fully exercise. Reference gold: 2026-03-01 Ward A 2, Ward B 4, Ward C 1; 2026-03-02 Ward A 1, Ward C 1; 9 silver rows. Gold = silver passes even when both are wrong. If you did not execute, these are predictions.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 2](02-repository-context.md) | [Projects and sessions](../02-projects-and-sessions.md) | [Next: module 4](04-build-and-test.md)
