---
title: "Module 3: Design risk-based tests"
description: Translate a fictional member profile rule into prioritised cases and open questions.
---
# Module 3: Design risk-based tests

## Example requirement

This fictional example is not an Australian Unity product rule. **AC1:** A member can save a preferred name of 1–40 characters and sees the saved value when reopening the profile. **AC2:** An empty or overlong value shows a validation message and leaves the saved value unchanged.

## From risk to cases

Start each case with an independent synthetic profile named `Sample`. Use repeated ASCII `A` characters to isolate length from character-set questions. Prioritise silent data loss and incorrect acceptance over presentation details.

| Case | Input length | Expected observation | Suggested layer |
|---|---|---|---|
| AC2-empty | 0 | Validation message; reopen shows `Sample` | UI and validation |
| AC1-min | 1 | Reopen shows `A` | Validation and persistence |
| AC1-normal | 20 | Reopen shows all 20 characters | Integration |
| AC1-near-max | 39 | Reopen shows all 39 characters | Validation |
| AC1-max | 40 | Reopen shows all 40, without truncation | UI journey |
| AC2-over | 41 | Validation message; reopen shows `Sample` | UI and validation |

The 40-character case catches an exclusive upper bound. The 41-character case catches silent truncation that would otherwise look like a successful save. A validation-only test cannot prove persistence.

## Questions before automation

Do spaces count? How are combined Unicode characters counted? What should happen if saving times out? Ask the requirement owner before treating any answer as a pass condition. An exploratory check can record what happens without declaring it correct.

In Plan mode, ask Copilot to map these cases to existing test names and identify uncovered risks. Review the mapping against assertions, not filenames. A proposed case is not an executed test.

## Practise: complete the boundary table

Extend your [quick start](../before-the-session.md) notes with 0, 1 and 39 in Practice. Reset before each case. Record the message and reopened value for all six lengths. The suggested layers above describe a real suite, not the local lab.

> Optional Copilot prompt: Compare my six rows with AC1 and AC2. Which failures would be invisible if I checked only the save message? Do not assume an API was called.

<details>
<summary>Self-check: classify the six rows</summary>
<p>0 rejects and preserves Sample. 1, 20 and 39 save exactly. 40 and 41 both fail on the reopened value, not the message. If you did not execute, these are predictions. Do not infer a whitespace rule.</p>
</details>

[Learning paths](../before-the-session.md#choose-your-path) | [Previous: module 2](02-repository-context.md) | [Projects and sessions](../02-projects-and-sessions.md) | [Next: module 4](04-build-and-test.md)
