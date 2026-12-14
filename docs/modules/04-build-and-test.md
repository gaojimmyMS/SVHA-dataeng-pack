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

## Practise: expose a missing check

Use the [extracted lab](../before-the-session.md), **not this documentation repository**. In a terminal opened beside `profile.js`, run each line separately with Node.js 22+. No package installation is needed. Without Node, review [the baseline](https://github.com/gaojimmyMS/ausunity-testeng-demo/blob/main/baseline.test.js) and predict the results instead.

```text
node --version
node --test baseline.test.js
node regression.cjs practice
node regression.cjs reference
```

Copy `baseline.test.js` to `challenge.test.js`. Add one new test for length 40, then run `node --test challenge.test.js`. Change only the new fixture to `reference` and repeat. Record both outcomes.

> Optional Copilot prompt: In challenge.test.js only, add an independent AC1 upper-bound check using the existing Node test conventions. Verify both feedback and saved value. Leave the model untouched.

<details>
<summary>Self-check: expected exits and worked test</summary>
<p>Baseline passes 2/2. Practice exits non-zero with exactly two failures (40 and 41); Reference passes 6/6. Any other failure needs investigation. The challenge should pass 2/3, then 3/3. These are model checks only.</p>
<pre><code>test("AC1: exactly 40 letters survive reopening", () =&gt; {
  const profile = createProfile("practice");
  const input = "A".repeat(40);
  assert.equal(profile.save(input), true);
  assert.equal(profile.read(), input);
});</code></pre>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 3](03-plan-a-change.md) | [Integrated Canvas](../03-canvas.md) | [Next: module 5](05-review-a-pull-request.md)
