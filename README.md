# GitHub Copilot for St Vincent's Health Australia data engineers

**[Start learning at your own pace](https://gaojimmyms.github.io/SVHA-dataeng-pack/before-the-session.html)** · [Practice lab](https://github.com/gaojimmyMS/svha-dataeng-demo) · [Prompt cheat sheet](docs/cheat-sheet.md)

Plan a pipeline change, find two deliberately seeded data defects and write a reproducible incident note. The lab runs locally with Python 3.10+ and the standard library only. Copilot is optional and no Microsoft Fabric capacity is needed. Examples use Fabric terms (Lakehouse, notebooks, Delta tables) and fictional, synthetic data.

## 15-minute quick start

| Time | Activity | Output to review |
|---|---|---|
| 3 min | [Download the lab](https://github.com/gaojimmyMS/svha-dataeng-demo/archive/refs/heads/main.zip), extract it and open a terminal in the folder | `python --version` shows 3.10 or later |
| 5 min | Run `python pipeline.py practice` and `python pipeline.py reference`. Compare the gold tables | Both report `Succeeded`; the counts differ |
| 4 min | Run `python reconcile.py practice` and `python reconcile.py reference` | Explain which checks catch the gap and which pass anyway |
| 3 min | [Check your findings](docs/before-the-session.md#check-your-results) | Write a short incident note with the evidence and limitations |

## Reference library

**[Data engineering agents, skills and MCP servers](docs/04-harness-and-toolkits.md#data-engineering-agents-skills-and-mcp-servers)** — browse optional resources for Fabric, Azure, PySpark, SQL and data-quality work. Starred entries are suggested starting points.

| Modules | What to look up |
|---|---|
| [1. Setup](docs/modules/01-setup-check.md) · [2. Context](docs/modules/02-repository-context.md) | Establish a baseline and move between VS Code, CLI and the app |
| [3. Plan](docs/modules/03-plan-a-change.md) · [4. Build and test](docs/modules/04-build-and-test.md) | Define grain, keys and watermarks; reconcile against the source |
| [5. PR review](docs/modules/05-review-a-pull-request.md) · [6. Load triage](docs/modules/06-failure-triage.md) | Challenge plausible numbers and investigate failed or late loads |
| [7. Lineage and hand-off](docs/modules/07-work-items-and-playback.md) · [8. Tools](docs/modules/08-which-tool-when.md) | Record evidence and choose where to work |

The [site](docs/index.md) also includes guides 00–05. The [import checklist](docs/00-bring-your-customisations.md) maps [AGENTS.md](AGENTS.md), instructions, agents, prompts, a triage skill and an issue form to their intended use. Merge selected examples into an approved data repository; don't replace its rules. See [contributing](CONTRIBUTING.md) and [publishing](docs/publishing.md).

Use only synthetic data. Never paste patient, staff or clinical information, identifiers, credentials, connection strings, internal links or raw logs into the pack or prompts. Review screenshots and reports before sharing. Use approved non-production workspaces only.

*Module structure inspired by [Vic's Copilot product-teams template](https://github.com/vicperdana/copilot-product-teams-template).*
