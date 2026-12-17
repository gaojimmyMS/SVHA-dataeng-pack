---
title: "Module 4: Build and test transforms"
description: Choose unit tests, data-quality assertions or reconciliation to prove a pipeline claim with synthetic data.
---
# Module 4: Build and test transforms

## Choose the cheapest check that proves the claim

| Check | Proves | Misses |
|---|---|---|
| Unit test on a transform function | Watermark and dedup logic on small synthetic rows | Volume, schema drift and platform behaviour |
| Data-quality assertion | Nulls, duplicate keys and allowed values within one layer | Rows that never arrived |
| Reconciliation against source | Landed (bronze) counts and keys survive into silver and gold | Why a row was lost |

For the [fictional admissions rule](03-plan-a-change.md), "gold total equals silver rows" is internally consistent but cannot detect a row dropped before silver. Reconcile against the source, not the layer you just built.

## Worked example

Assuming silver rows are dictionaries keyed by column name, as the lab baseline uses, a focused unit test for AC1 looks like this:

```python
import unittest
from pipeline import run_pipeline

class LateArrivingTest(unittest.TestCase):
    def test_late_arriving_admission_is_in_silver(self):
        silver = run_pipeline("practice")["silver"]
        ids = [row["admission_id"] for row in silver]
        self.assertIn("A1009", ids)
```

Keep the expected key in the test, not derived from the output. Prefer one claim per test so a failure names the broken rule.

## In a Fabric notebook

The same idea maps to a Microsoft Fabric Lakehouse: keep transforms as functions you can call on a small Spark DataFrame, assert on Delta table counts in a non-production workspace, and reconcile silver against the bronze table (verify). The lab's optional `fabric/ward_admissions_notebook.py` is unverified and not executed. A local pass is not evidence about a Lakehouse.

## Practise: expose a missing check

Use the [extracted lab](../before-the-session.md), **not this documentation repository**. In a terminal opened beside `pipeline.py`, run each line separately with Python 3.10+. No package installation is needed. Without Python, review [the baseline](https://github.com/gaojimmyMS/svha-dataeng-demo/blob/main/test_baseline.py) and predict the results instead.

```text
python -m unittest test_baseline -v
python reconcile.py practice
python reconcile.py reference
```

Copy `test_baseline.py` to `test_challenge.py`. Add the test above, then run `python -m unittest test_challenge -v`. Change only the new test's mode to `reference` and repeat. Record both outcomes.

> Optional Copilot prompt: In test_challenge.py only, add an independent AC1 check that the late-arriving admission reaches silver, using the existing unittest conventions. Leave pipeline.py untouched.

<details>
<summary>Self-check: expected exits</summary>
<p>Baseline passes 2/2 — it misses both defects. <code>reconcile.py practice</code> passes 4/6 and exits 1, with exactly R1 (late-arriving rows) and R2 (distinct admissions preserved) failing. Reference passes 6/6 and exits 0. Any other failure needs investigation. The challenge passes 2/3 in Practice, then 3/3 after changing only the new test to <code>reference</code>. These are local model checks only.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 3](03-plan-a-change.md) | [Integrated Canvas](../03-canvas.md) | [Next: module 5](05-review-a-pull-request.md)
