---
title: "Module 7: Report defects and test evidence"
description: Connect reproducible defects, execution results and outstanding risks to the original requirement.
---
# Module 7: Report defects and test evidence

**Focus:** give the next person enough information to reproduce the failure and assess its impact.

## Choose the system of record

Confirm which work item owns scope, acceptance criteria and status. If your team uses both GitHub Issues and Azure DevOps, cross-reference approved items within their access boundaries.

Do not assume automatic two-way synchronisation or create a second backlog just for an agent.

## A durable hand-off

| Record | Keep |
|---|---|
| Issue | Accepted behaviour, exclusions, owner and unresolved decisions |
| Branch and PR | Work-item reference, reviewed changes and remaining risks |
| Checks | Case IDs, commands or manual steps, revision, environment and pass/fail/blocked/not-run status |
| Integration | Contract decisions and whether evidence uses mocks or approved non-production services |
| Defect | Synthetic preconditions, expected versus actual, impact, first failure and retry outcomes |
| Next step | A specific blocker or follow-up, not a vague claim of completion |

An approved Azure DevOps connector may help retrieve context, but supported operations, authentication and permissions require checking (verify). Manual linking is a valid fallback; a read connection does not authorise status updates.

## Example defect draft

**Illustration only — AC1-max: profile shows the previous name after a reported save.** Start with `Sample`, enter 40 `A` characters, save and reopen. Expected: all 40 characters remain. Observed in the example: success banner followed by `Sample`; retry passed. Impact: a member may believe an update persisted when it did not. Revision and environment are unknown. Confirm with an isolated fixture before assigning a cause.

For a real hand-off, attach approved evidence and identify who will retest the fix. Keep unexecuted cases and residual risk visible.

Record model and usage information only where exposed and allowed. Do not estimate tokens or invent a cost saving from an unavailable metric. Label prepared examples separately from observed results.

## Sharing safely

Use synthetic screenshots and a reviewed summary. Keep personal, health and financial information, internal URLs, private work-item contents and credentials out of this pack and any public dashboard.

[Previous: module 6](06-failure-triage.md) | [Guardrails and tokens](../05-guardrails-and-tokens.md) | [Next: module 8](08-which-tool-when.md)
