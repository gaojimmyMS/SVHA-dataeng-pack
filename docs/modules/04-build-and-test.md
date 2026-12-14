---
title: "Module 4: Automate regression checks"
description: Choose a test layer, isolate synthetic fixtures and verify observable outcomes.
---
# Module 4: Automate regression checks

## Choose the cheapest check that proves the claim

Use the target suite's existing runner and helpers. A fast validation test can cover every length boundary. A contract check compares requests and errors with the agreed specification. A smaller set of journey tests can show whether a member sees the saved value after reopening.

For the [fictional profile rule](03-plan-a-change.md), a success banner alone misses a lost update. This pseudocode describes the intended observations, not a callable API:

```text
for each (length, accepted) in [(40, true), (41, false)]:
    arrange a fresh synthetic profile with saved name "Sample"
    try:
        enter "A" repeated length times and attempt to save
        if accepted:
            wait for save completion
        else:
            assert an accessible validation message is shown
        reopen the profile and wait for a fresh read to complete
        assert displayed name equals (entered value if accepted else "Sample")
    finally:
        remove the isolated fixture
```

Keep the expected input separate from the value the UI displays while typing. Reading the expected value back from a truncated field could make a broken test pass. Prefer a condition with a bounded timeout over a fixed sleep.

## Control dependencies

Use supported synthetic fixtures and contract-backed mocks to reproduce errors. If the UI prevents entry of a 41st character, record the observed behaviour against AC2; do not quietly change the expected result. Check the service boundary separately where its contract permits. A mock cannot prove persistence in a deployed service.

## Evidence for review

Run the documented focused selection in the approved test repository. Record revision, command or manual steps, environment, fixture, dependency mode and actual result. Where practical, confirm the regression check fails on a known affected revision and passes on the fix. Otherwise mark that comparison unverified.

[Previous: module 3](03-plan-a-change.md) | [Integrated Canvas](../03-canvas.md) | [Next: module 5](05-review-a-pull-request.md)
