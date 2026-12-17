---
name: pipeline-failure-triage
description: Use when investigating a failed, late or silently incorrect data load from sanitised evidence and planning a controlled rerun.
---
1. Inspect only approved, sanitised evidence. Identify the first affected run, revision, workspace or environment, batch, data mode, expected result and first observed mismatch (for example row counts by layer). List missing evidence.
2. Compare with the last known good run and any reruns. Separate ingestion, transform, write and reporting failures. A successful status or a passing rerun does not establish a root cause.
3. Rank plausible causes: source data (late, duplicate or malformed rows), transform logic (watermark, key, join, filter), schema drift, environment and capacity. For each, give supporting or contradictory evidence and one check that could distinguish it.
4. Propose a narrow reproduction with synthetic data in an approved non-production workspace. Do not execute commands, change files, rerun pipelines, delete data or update work items as part of this skill.
5. Return an incident or defect draft with lineage (source to gold), expected versus actual counts, impact, reproducibility, evidence gaps and the next owner to confirm. Omit patient, staff and clinical details and raw logs.
