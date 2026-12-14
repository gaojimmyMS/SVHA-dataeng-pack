# GitHub Copilot for Australian Unity test engineers

Use the GitHub Copilot app to turn an acceptance criterion into test cases, review automated checks and explain a failed run. This is a **reference pack**, not a runnable test suite or a description of Australian Unity's internal systems.

Start with the [readiness checklist](docs/before-the-session.md) or [prompt cheat sheet](docs/cheat-sheet.md). For a discussion without a test environment, use the [fictional member profile requirement](docs/modules/03-plan-a-change.md).

## 15-minute quick start

| Time | Activity | Output to review |
|---|---|---|
| 3 min | [Sign in](docs/01-install.md) and [open this pack](docs/02-projects-and-sessions.md) in Plan mode | Correct checkout, no edits |
| 5 min | Ask: "Read only the example requirement in module 3. Propose boundary cases with expected outcomes. Flag missing rules." | Compare with the case table, especially 40 versus 41 characters |
| 4 min | Ask: "Would checking a success banner alone prove the change was saved? Suggest a stronger assertion." | Compare with [module 4](docs/modules/04-build-and-test.md) |
| 3 min | Ask: "Draft a hand-off for cases we designed but did not run." | No invented passes, clear next action |

## Reference library

**[Testing agents, skills and MCP servers](docs/04-harness-and-toolkits.md#testing-agents-skills-and-mcp-servers)** — browse 29 optional resources for test planning, Playwright, accessibility, coverage and defect investigation. Starred entries are suggested starting points.

| Modules | What to look up |
|---|---|
| [1. Setup](docs/modules/01-setup-check.md) · [2. Context](docs/modules/02-repository-context.md) | Establish a baseline and move between VS Code, CLI and the app |
| [3. Test design](docs/modules/03-plan-a-change.md) · [4. Automation](docs/modules/04-build-and-test.md) | Prioritise risks and choose assertions at the right layer |
| [5. PR review](docs/modules/05-review-a-pull-request.md) · [6. Failure triage](docs/modules/06-failure-triage.md) | Challenge false positives and investigate failures |
| [7. Evidence](docs/modules/07-work-items-and-playback.md) · [8. Tools](docs/modules/08-which-tool-when.md) | Report defects and choose where to work |

The [site](docs/index.md) also includes guides 00–05. The [import checklist](docs/00-bring-your-customisations.md) maps [AGENTS.md](AGENTS.md), instructions, agents, prompts, a triage skill and an issue form to their intended use. Merge selected examples into an approved test repository; don't replace its rules. See [contributing](CONTRIBUTING.md) and [publishing](docs/publishing.md).

Use only synthetic data. Never paste real member, employee, health or financial information, credentials, internal links or raw traces into the pack or prompts. Review screenshots and reports before sharing. Use approved non-production targets only.

*Module structure inspired by [Vic's Copilot product-teams template](https://github.com/vicperdana/copilot-product-teams-template).*

## Presenter demo flow

These 35-minute presenter notes stay outside the Pages source. The README itself is visible to repository readers.

**Prepare:** Open modules 3, 4 and 6. For a live run, arrange an approved test repository with a documented runner, isolated synthetic fixtures and a known baseline. Otherwise use the examples below and label them as illustrations. No connectors are required.

| Minutes | Show | Ask the audience |
|---|---|---|
| 0–5 | Introduce the fictional preferred-name rule and data boundaries | What would a member notice if a save silently failed? |
| 5–10 | Compare path, branch and applicable instructions across clients using [guide 00](docs/00-bring-your-customisations.md) | Which fixture and runner conventions actually apply? |
| 10–17 | Generate a case table in Plan mode, then compare it with module 3 in Canvas or the editor | Which case distinguishes `< 40` from `<= 40`? |
| 17–24 | Inspect one existing test in the approved suite, or use the pseudocode in module 4 | What could still be broken if this test passed? |
| 24–31 | Use the read-only reviewer on a test diff if available. Discuss the failure below using module 6 | What observation would separate a fixture problem from a product defect? |
| 31–35 | Draft a defect hand-off and identify who needs to confirm the remaining risk | Which claims are supported by evidence? |

**Prepared failure, not a run:** A synthetic profile starts with `Sample`. Saving 40 `A` characters shows success, but reopening the profile shows `Sample`. A subsequent run passes. Ask Copilot to separate observations from hypotheses and suggest one controlled comparison. Check fixture isolation and whether the read completed before the assertion; don't conclude that the test is flaky from a retry alone.

**Fallback:** If access, preview or agent discovery fails, use the Markdown examples and paste the [cheat-sheet prompts](docs/cheat-sheet.md). Do not improvise an endpoint, enable unattended execution or report a demonstration as verified coverage.
