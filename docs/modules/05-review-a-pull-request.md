---
title: "Module 5: Review through a pull request"
description: Review generated code against acceptance criteria, tests and integration risks.
---
# Module 5: Review through a pull request

**Focus:** review what changed and the evidence behind it, not how persuasive the agent's summary sounds.

## A useful PR description

Link the issue and identify the intended behaviour, scope, implementation choices, checks actually run and known gaps. Include synthetic screenshots only where they help explain a visible change.

If work happened in an isolated checkout, confirm the intended branch and commit reached the PR.

## Test engineering review

| Area | Questions |
|---|---|
| Behaviour | Do the acceptance criteria hold, including error and recovery paths? |
| Contracts | Do the fixtures and mocks reflect documented validation and error responses? |
| Isolation | Can cases run alone, in a different order and in parallel without sharing profile state? |
| Assertions | Would the test catch a save that reports success but discards the value? |
| Reliability | Are waits tied to observable events? Did retries, skips or snapshot updates hide a failure? |
| Scope | Are unrelated refactors, generated files or dependency changes justified? |
| Safety | Are fixtures synthetic and reports free of private data, credentials and production endpoints? |

## Agent review is input, not approval

The example `test-reviewer` and `api-contract-checker` agents are read-only roles. Discovery and available tools vary by client. Findings still need human judgement, and fixes belong in a separate editing session.

Human review, branch protection and required Actions checks apply to AI-assisted changes just as they do to manual changes. Security scanning and automated fix capabilities depend on licensing, policy and repository configuration (verify).

## After a revision

Review the updated diff and rerun checks affected by the change. A successful old run does not validate new commits. Do not merge simply because the agent reported success.

[Previous: module 4](04-build-and-test.md) | [Guardrails](../05-guardrails-and-tokens.md) | [Next: module 6](06-failure-triage.md)
