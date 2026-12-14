---
name: failure-triage
description: Use when investigating a failed or intermittent test from sanitised evidence and planning a controlled reproduction.
---
1. Inspect only approved, sanitised evidence. Identify the first failing case, revision, environment, data mode, expected outcome and first observed mismatch. List missing evidence.
2. Compare with the last known pass and any retries. Separate setup and teardown errors from assertion failures. A passing retry does not establish a root cause.
3. Rank plausible product, test, fixture and environment causes. For each, give supporting or contradictory evidence and one check that could distinguish it.
4. Propose a narrow reproduction with isolated synthetic data in an approved non-production environment. Do not execute commands, change files, quarantine tests or update work items as part of this skill.
5. Return a defect draft with steps, expected versus actual, impact, reproducibility, evidence gaps and next owner to confirm. Omit private details and raw logs.
