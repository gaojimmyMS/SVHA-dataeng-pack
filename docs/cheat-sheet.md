# Test engineering cheat sheet

Use these prompts with approved context and synthetic data only. Replace bracketed text before use.

| Goal | Prompt |
|---|---|
| [Design cases](modules/03-plan-a-change.md) | "Map [criterion] to risks, boundaries, negative cases and expected outcomes. Flag unspecified rules. Do not edit." |
| Explore manually | "Draft a charter for [journey] covering keyboard use, feedback and recovery. Separate observations to collect from pass criteria." |
| [Automate](modules/04-build-and-test.md) | "Use the existing suite to cover [gap] with an isolated fixture. Change tests only. Report exactly what ran." |
| Check a contract | "Compare [mock] and [API test] with [contract]. Cite mismatches. Do not call services." |
| [Review a PR](modules/05-review-a-pull-request.md) | "Which regression could slip through these assertions? Cite the line and the missing observation." |
| [Triage](modules/06-failure-triage.md) | "From [sanitised failure], separate facts from hypotheses. Suggest one controlled comparison per hypothesis." |
| [Hand off](modules/07-work-items-and-playback.md) | "Draft a defect with preconditions, steps, expected versus actual, impact, retries and gaps. Do not post it." |

Use `plan-issue` for design, `test-author` or `write-tests` for automation, `test-reviewer` and `api-contract-checker` for read-only review, and `failure-triage` for investigation. See [import and invocation](00-bring-your-customisations.md).

[Guide index](index.md) · [Guardrails and tokens](05-guardrails-and-tokens.md)
