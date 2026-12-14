# GitHub Copilot for Australian Unity test engineers

**[Start learning at your own pace](https://gaojimmyms.github.io/ausunity-testeng-pack/before-the-session.html)** · [Practice repository](https://github.com/gaojimmyMS/ausunity-testeng-demo) · [Prompt cheat sheet](docs/cheat-sheet.md)

Design tests, find two deliberately seeded defects and write a reproducible defect report. Work independently in a browser. Copilot is optional; automated checks require Node.js 22 or later. This documentation pack contains no application. The separate lab uses fictional data and no backend.

## 15-minute quick start

| Time | Activity | Output to review |
|---|---|---|
| 3 min | [Download the lab](https://github.com/gaojimmyMS/ausunity-testeng-demo/archive/refs/heads/main.zip), extract it and open `index.html` | Practice starts at `Sample` |
| 5 min | Predict results for 20, 40 and 41 letters. Reset, choose a length, save and reopen for each | Record both feedback and stored value |
| 4 min | Repeat in Reference | Explain what a message-only check misses |
| 3 min | [Check your findings](docs/before-the-session.md#check-your-results) | Write a short defect report with the evidence and limitations |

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
