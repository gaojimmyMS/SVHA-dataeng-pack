---
title: Start learning
description: Practise reconciling a fictional ward admissions load independently, with a 15-minute lab and worked answers.
---
# Start learning

Can a pipeline report success and still lose admissions? Use the **15-minute quick start** to find out. You need Python 3.10 or later, a way to extract a ZIP and somewhere to take notes. No sign-in, Fabric capacity, packages or team environment required.

[Download the practice lab (ZIP)](https://github.com/gaojimmyMS/svha-dataeng-demo/archive/refs/heads/main.zip) · [View the lab repository](https://github.com/gaojimmyMS/svha-dataeng-demo)

The lab is fictional. It uses synthetic admissions and made-up patient references (`P-001`…). It is not an SVHA system, dataset or business rule.

## Choose your path

Times are estimates, including the quick start. Select one row. Open each linked module, complete its **Practise** task, then reveal the self-check. Return here for the [final quiz](#final-quiz).

| Path | Suggested order | Finish with |
|---|---|---|
| Pipeline fundamentals · 45 min | Quick start → [Setup](modules/01-setup-check.md) → [Plan](modules/03-plan-a-change.md) → [Triage](modules/06-failure-triage.md) → [Hand-off](modules/07-work-items-and-playback.md) | A requirement mapped to grain, key and watermark, and a reproducible incident note |
| Data quality and testing · 60–90 min | Quick start → [Setup](modules/01-setup-check.md) → [Plan](modules/03-plan-a-change.md) → [Build and test](modules/04-build-and-test.md) → [Review](modules/05-review-a-pull-request.md) → [Triage](modules/06-failure-triage.md) | A check that distinguishes the two modes |
| Experienced Copilot users · 45 min | Quick start → [Context](modules/02-repository-context.md) → [Review](modules/05-review-a-pull-request.md) → [Hand-off](modules/07-work-items-and-playback.md) → [Tools](modules/08-which-tool-when.md) | A reviewed prompt, a PR review and an evidence summary |

**Using Copilot?** [Sign in](01-install.md) and [open the extracted lab folder](02-projects-and-sessions.md). Use the prompts in the modules. Otherwise answer each prompt yourself. The [resource catalogue](04-harness-and-toolkits.md) is optional.

## Quick start in 15 minutes

1. **Open the lab (3 min).** Extract the entire ZIP and open a terminal in the extracted folder. Run `python --version` (or `python3 --version`). Open `data/admissions_batch1.csv` and `data/admissions_batch2.csv` and skim them.
2. **Predict and run (5 min).** The requirement: every admission that lands, including late-arriving rows, appears **exactly once** in silver, and two separate admissions for the same patient on the same day both count. Predict the number of distinct admissions, then run `python pipeline.py practice` and `python pipeline.py reference`. Record the silver rows, the gold table and the status of each.
3. **Reconcile (4 min).** Run `python reconcile.py practice` and `python reconcile.py reference`. Which checks fail? Which checks pass in Practice even though the numbers are wrong? Switching to Reference changes the implementation; it is not a retry.
4. **Report (3 min).** Open `pipeline.py` and read `incremental_filter` and `deduplicate`. Write one sentence on the impact of each gap. Add the mode, commands, expected and observed counts. Compare with the answers below.

Copy this row into local notes for each run. Keep the download date or revision and your next module so you can resume. The site does not save progress.

```text
Date/revision | Mode | Command | Prediction | Status | Silver rows | Gold differences | Checks failed | Result
```

## Check your results

<details>
<summary>Reveal the two defects and worked example</summary>
<p>Bronze holds 10 rows: 9 distinct admissions plus a resent A1003. Both modes report <code>Succeeded</code> and exit 0. Reference loads 9 silver rows; gold for 2026-03-01 is Ward A 2, Ward B 4, Ward C 1, and for 2026-03-02 Ward A 1, Ward C 1. Practice loads 7 rows and shows Ward B 2 on 2026-03-01.</p>
<p><strong>Defect 1, wrong watermark column:</strong> Practice filters batch 2 on <code>admitted_at</code> later than the latest admission in batch 1 (2026-03-01T21:10). A1009 was admitted at 16:30 but landed a day late, so it is silently dropped. Reference filters on <code>loaded_at</code>.</p>
<p><strong>Defect 2, wrong deduplication key:</strong> Practice deduplicates on patient and admission date, merging A1004 and A1005, two real admissions for P-004. Reference deduplicates on <code>admission_id</code> and keeps the latest load.</p>
<p><code>reconcile.py practice</code> passes 4/6 and exits 1: R1 (A1009 missing) and R2 (bronze distinct 9, silver 7) fail. R3–R6 pass, including R4 "gold equals silver", because both layers are consistently wrong. Reference passes 6/6. <code>test_baseline.py</code> passes 2/2 in Practice too.</p>
<p>Example note: Practice, local lab, synthetic data. Ran <code>python reconcile.py practice</code>. Expected 9 distinct admissions in silver; observed 7. A1009 (late-arriving) missing; A1004 and A1005 merged. Gold under-counts Ward B on 2026-03-01 by 2. Status reported Succeeded. Local simulation only; no Fabric workspace was tested; rerun idempotency not checked.</p>
</details>

## If you get stuck

| Symptom | Next step |
|---|---|
| ZIP blocked or Python unavailable | Respect device policy. Read the CSVs and `pipeline.py` on GitHub and predict the results. Mark execution **not run**. |
| `python` not found | Try `python3`. Check the version is 3.10 or later. |
| `No such file or directory` | Run the commands from the extracted folder that contains `pipeline.py`, not from inside the ZIP or a parent folder. |
| Different counts | Check the mode argument and that the CSVs are unchanged. Record the first mismatch separately. |
| No Copilot | Use the written route in each module. Every exercise works without it. |

## Final quiz

Answer before expanding each explanation. If you miss one, revisit [planning](modules/03-plan-a-change.md), [load triage](modules/06-failure-triage.md) or [lineage and hand-off](modules/07-work-items-and-playback.md) and try again.

<details>
<summary>1. Does a Succeeded status prove the load is complete?</summary>
<p>No. Both modes report success. Only reconciliation against what landed (bronze or source counts) reveals the two missing admissions.</p>
</details>

<details>
<summary>2. Gold total equals silver rows (R4). Why isn't that enough?</summary>
<p>It compares a layer with the one it was built from. If silver is already wrong, gold agrees with it. Reconcile against the source, not the layer you just built.</p>
</details>

<details>
<summary>3. Practice fails and Reference passes. Is the defect intermittent?</summary>
<p>No. The implementation changed. Rerun the same mode on the same inputs before drawing conclusions about flakiness. Keep both results.</p>
</details>

<details>
<summary>4. Can six passing local checks be reported as evidence for a Fabric Lakehouse?</summary>
<p>No. They test local Python on local CSVs. Fabric evidence requires a run in an approved non-production workspace, with its own counts, revision and environment recorded.</p>
</details>

**Finish when** you can answer all four, produce your chosen path's output and identify one untested risk, such as rerun idempotency. If you worked from written examples, label the output as a design review and return to [the lab](#quick-start-in-15-minutes) for execution when available.

[Review the plan](modules/03-plan-a-change.md) · [Review the evidence](modules/07-work-items-and-playback.md) · [All modules](index.md#modules-title)
