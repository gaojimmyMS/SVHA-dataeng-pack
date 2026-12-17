# Data engineering cheat sheet

Use these prompts with approved context and synthetic data only. Replace bracketed text before use.

| Goal | Prompt |
|---|---|
| [Plan a change](modules/03-plan-a-change.md) | "For [requirement], state the affected tables, grain, business key, watermark and edge cases (late, duplicate, missing, rerun). Flag unspecified rules. Do not edit." |
| Explain a notebook | "Explain what [notebook] reads, writes and filters, layer by layer. List assumptions about keys and load order. Do not run it." |
| [Build and test](modules/04-build-and-test.md) | "Add the smallest check that would detect [gap], reconciling against bronze. Use synthetic fixtures. Change checks only. Report exactly what ran." |
| Check a contract | "Compare [schema or contract] with [transform] and [fixtures]. Cite mismatches in names, types, nullability and keys. Do not query workspaces." |
| [Review a PR](modules/05-review-a-pull-request.md) | "Which data error could slip through this change? Check key, watermark, idempotency and sensitive columns. Cite the line and the missing check." |
| [Triage a load](modules/06-failure-triage.md) | "From [sanitised counts by layer], separate facts from hypotheses. Suggest one controlled comparison per hypothesis." |
| [Hand off](modules/07-work-items-and-playback.md) | "Draft an incident note with lineage, expected versus actual counts, impact, reruns and gaps. Do not post it." |

Use `plan-pipeline-change` for planning, `pipeline-author` or `write-data-tests` for changes and checks, `pipeline-reviewer` and `data-contract-checker` for read-only review, and `pipeline-failure-triage` for investigation. See [import and invocation](00-bring-your-customisations.md).
