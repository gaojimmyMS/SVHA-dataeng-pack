# 0. Bring your existing customisations

Use an approved **data repository** (for example, one connected to a Fabric workspace through Git integration) for execution. This pack supplies examples, not a pipeline, data or workspace access.

## Live hand-off: VS Code / CLI to the GitHub Copilot app

You are changing the working surface, not starting the project again. Use the same small task throughout.

| Surface | Show | Evidence |
|---|---|---|
| VS Code | The existing notebooks, SQL and checks, current branch and repository customisations | The rules already live alongside the code |
| Copilot CLI | Launch `copilot` from that clone if installed and authenticated; ask it to explain the applicable rules without editing | The CLI can inspect the repository files; confirm which customisations it discovers |
| GitHub Copilot app | Open that existing local clone using the supported controls (verify), then start a Plan session | Confirm its actual checkout, branch and applicable instructions before implementation |

Run these read-only checks in the terminal associated with each surface:

```powershell
git rev-parse --show-toplevel
git branch --show-current
git status --short
git diff --stat
```

Compare the paths as well as the branch names. If the app creates a separate worktree/clone or selects another branch, uncommitted changes do not automatically follow. Choose the intended checkout or transfer reviewed commits deliberately; do not overwrite files to simulate a hand-off.

Finish or pause the previous agent before another agent edits the same checkout. In the app, use this hand-off prompt:

> Read AGENTS.md and the repository Copilot instructions. Inspect the current branch and uncommitted diff. Identify the layers, grain and keys of the affected tables, existing data checks and missing context for my criterion. Do not change files or run notebooks.

**Carries across:** source files, commits, branches and repository customisation files, subject to each client's support and discovery rules.

**Does not automatically carry across:** chat history, active agent state, running terminals, personal settings, authentication, MCP/plugin configuration or tool approvals. Give the app a short task summary; do not assume it remembers the VS Code/CLI conversation.

## Import checklist

1. Open a branch in the data repo. Read its existing `AGENTS.md` and `.github/` before changing anything.
2. Bring your existing VS Code/CLI customisations with you. Merge only the relevant rules or examples below; do not overwrite existing files.
3. Confirm the data contracts, check framework, permitted workspaces and how changes are promoted (for example Fabric deployment pipelines). Adapt example paths such as `notebooks/`, `sql/`, `contracts/` and `schemas/` to the actual repository.
4. Open a new session and ask: *"Read the repository instructions. List the applicable rules and available agents and skills. Do not change files."* Check the answer against the files; discovery and reload behaviour can vary by client (verify).
5. Try one small task, inspect the diff and propose the customisations in a PR.

| Bring across | Location in this pack | Check before use |
|---|---|---|
| Repository brief | `AGENTS.md` | Merge the example data brief, not the reference-pack instructions |
| Shared instructions | `.github/copilot-instructions.md` | Merge data engineering rules into the existing file |
| Path-scoped rules | `.github/instructions/data-pipelines.instructions.md`, `.github/instructions/data-contracts.instructions.md` | Adapt `applyTo` globs to the actual layout |
| Authoring agent | `.github/agents/pipeline-author.agent.md` | Confirm discovery and supported tool aliases; review its edits and command permissions |
| Read-only agents | `.github/agents/pipeline-reviewer.agent.md`, `.github/agents/data-contract-checker.agent.md` | Confirm discovery and supported tool aliases in each client |
| Skill | `.github/skills/pipeline-failure-triage/SKILL.md` | Copy the whole skill folder; supply sanitised observations only |
| Prompt templates | `.github/prompts/plan-pipeline-change.prompt.md`, `.github/prompts/write-data-tests.prompt.md` | VS Code prompt-file support depends on the harness; app/CLI slash-command support (verify). Fallback: paste the body and replace its input variables |
| Optional issue template | `.github/ISSUE_TEMPLATE/copilot-task.yml` | Create the `copilot-ready` label if you want automatic labelling |

**Do not copy `.github/workflows/pages.yml` into the data repo.** It publishes this pack's `docs/`. Keep the target repository's existing CI and deployment process.

Community toolkits and MCP servers are optional. Existing repository files are enough to start; do not copy credentials or assume one client's permissions carry over to another.

[Guide index](index.md) · [Next: install and sign in](01-install.md)
