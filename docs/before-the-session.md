---
title: Start learning
description: Practise testing a fictional member profile independently, with a 15-minute lab and worked answers.
---
# Start learning

Can a save look successful and still lose a change? Use the **15-minute quick start** to find out. You need a browser, a way to extract a ZIP and somewhere to take notes. No sign-in, paid tools or team environment required.

[Download the practice lab (ZIP)](https://github.com/gaojimmyMS/ausunity-testeng-demo/archive/refs/heads/main.zip) · [View the demo repository](https://github.com/gaojimmyMS/ausunity-testeng-demo)

## Choose your path

Times are estimates, including the quick start. Select one row. Open each linked module, complete its **Practise** task, then reveal the self-check. Return here for the [final quiz](#final-quiz).

| Path | Suggested order | Finish with |
|---|---|---|
| Manual testing · 45 min | Quick start → [Setup](modules/01-setup-check.md) → [Design](modules/03-plan-a-change.md) → [Triage](modules/06-failure-triage.md) → [Report](modules/07-work-items-and-playback.md) | Six case records and a reproducible defect |
| Automation · 60–90 min | Quick start → [Setup](modules/01-setup-check.md) → [Design](modules/03-plan-a-change.md) → [Automate](modules/04-build-and-test.md) → [Review](modules/05-review-a-pull-request.md) → [Triage](modules/06-failure-triage.md) | A regression check that distinguishes the two modes. Use Node.js 22+ for execution |
| Experienced Copilot users · 45 min | Quick start → [Context](modules/02-repository-context.md) → [Review](modules/05-review-a-pull-request.md) → [Evidence](modules/07-work-items-and-playback.md) → [Tools](modules/08-which-tool-when.md) | A reviewed prompt, corrected assertion and evidence summary |

**Using Copilot?** [Sign in](01-install.md) and [open the extracted demo folder](02-projects-and-sessions.md). Use the prompts in the modules with the fictional requirement below. Otherwise answer each prompt yourself. The [resource catalogue](04-harness-and-toolkits.md) is optional.

## Quick start in 15 minutes

1. **Open the lab (3 min).** Extract the entire ZIP and open `index.html` in the extracted folder. Keep `profile.js` beside it. Select **Practice**. The saved name should be `Sample`. The lab uses local memory, not real member data or a service.
2. **Predict and test (5 min).** AC1: 1–40 letters must save exactly. AC2: zero or more than 40 letters must show a validation message and leave the previous value unchanged. For each of **20, 40 and 41**, select **Reset**, choose the length, then **Save**. Record the message. Select **Reopen** and record the displayed name and length. Do not refresh the browser between Save and Reopen.
3. **Compare (4 min).** Switch to **Reference** and repeat the same three cases, resetting before each. Which message would have misled you? This comparison changes the implementation; it is not a retry.
4. **Report (3 min).** Write one sentence describing the impact of a mismatch. Add the mode, steps, expected and observed outcome. Compare with the answers below.

Copy this row into local notes for each attempt. Keep the download date or revision and your next module so you can resume. The site does not save progress.

```text
Date/revision | Mode | AC | Input length | Prediction | Save message | Reopened value | Result
```

## Check your results

<details>
<summary>Reveal the two defects and worked example</summary>
<p>20 letters: both modes report success and reopen with 20 letters. At 40, Practice reports success but reopens with <code>Sample</code>. At 41, Practice reports a validation error yet replaces <code>Sample</code> with 40 letters. Reference saves all 40 in the first case and preserves <code>Sample</code> in the second.</p>
<p>Example report: AC2, Practice, fresh profile. Reset → 41 → Save → Reopen. Expected validation and unchanged <code>Sample</code>. Observed validation but 40 letters on reopen. A rejected change overwrote a saved value. This is a local simulation; no service was tested.</p>
</details>

## If you get stuck

| Symptom | Next step |
|---|---|
| ZIP or local scripts blocked | Respect device policy. Use the [written scenario](modules/03-plan-a-change.md) and worked example above. Mark execution **not run**. |
| No length buttons | Open the extracted file, not a preview inside the ZIP. Confirm `profile.js` is alongside it and JavaScript is permitted. |
| Different results | Check the mode, reset before each attempt and use **Reopen**, not browser refresh. Record the first mismatch separately. |
| No Node.js or Copilot | Use the manual path. Read the sample checks and predict their results without claiming execution. |

## Final quiz

Answer before expanding each explanation. If you miss one, revisit the [boundary cases](modules/03-plan-a-change.md), [failure triage](modules/06-failure-triage.md) or [evidence guide](modules/07-work-items-and-playback.md) and try again.

<details>
<summary>1. Does a success message prove AC1?</summary>
<p>No. Compare the value after reopening with the original input. A success message alone misses the 40-letter defect.</p>
</details>

<details>
<summary>2. What must you check besides the error at 41 letters?</summary>
<p>Read the saved value again. AC2 requires both rejection and preservation of the previous name. Checking only the length limit misses an overwrite.</p>
</details>

<details>
<summary>3. Does passing in Reference make a Practice failure intermittent?</summary>
<p>No. The mode changed. Reproduce in the same mode with the same setup before drawing conclusions. Keep both results.</p>
</details>

<details>
<summary>4. Can six passing model checks be reported as browser or integration coverage?</summary>
<p>No. They test the in-memory model. Browser evidence requires interacting with the page; this lab never calls a backend.</p>
</details>

**Finish when** you can answer all four, produce your chosen path's output and identify one untested risk. If you worked from written examples, label the output as a design review and return to [the lab](#quick-start-in-15-minutes) for execution when available.

[Review the boundaries](modules/03-plan-a-change.md) · [Review the evidence](modules/07-work-items-and-playback.md) · [All modules](index.md#modules-title)
