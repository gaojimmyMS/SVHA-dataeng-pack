# 0. Bring your existing customisations

Use an approved **test repository** for execution. This pack supplies examples, not a runner, fixtures or service access.

## Live hand-off: VS Code / CLI to the GitHub Copilot app

You are changing the working surface, not starting the project again. Use the same small task throughout.

| Surface | Show | Evidence |
|---|---|---|
| VS Code | The existing test suite, current branch and repository customisations | The rules already live alongside the tests |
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

> Read AGENTS.md and the repository Copilot instructions. Inspect the current branch and uncommitted diff. Identify the test runner, fixture conventions, existing coverage and missing context for my criterion. Do not change files or run tests.

**Carries across:** source files, commits, branches and repository customisation files, subject to each client's support and discovery rules.

**Does not automatically carry across:** chat history, active agent state, running terminals, personal settings, authentication, MCP/plugin configuration or tool approvals. Give the app a short task summary; do not assume it remembers the VS Code/CLI conversation.

## Import checklist

1. Open a branch in the test repo. Read its existing `AGENTS.md` and `.github/` before changing anything.
2. Bring your existing VS Code/CLI customisations with you. Merge only the relevant rules or examples below; do not overwrite existing files.
3. Confirm the runner, fixture lifecycle, contracts and permitted environments. Adapt example paths such as `tests/`, `e2e/`, `contracts/` and `mocks/` to the actual suite.
4. Open a new session and ask: *"Read the repository instructions. List the applicable rules and available agents and skills. Do not change files."* Check the answer against the files; discovery and reload behaviour can vary by client (verify).
5. Try one small task, inspect the diff and propose the customisations in a PR.

| Bring across | Location in this pack | Check before use |
|---|---|---|
| Repository brief | `AGENTS.md` | Merge the example test brief, not the reference-pack instructions |
| Shared instructions | `.github/copilot-instructions.md` | Merge testing rules into the existing file |
| Path-scoped rules | `.github/instructions/test-automation.instructions.md`, `.github/instructions/api-contracts.instructions.md` | Adapt `applyTo` globs to the actual layout |
| Automation agent | `.github/agents/test-author.agent.md` | Confirm discovery and supported tool aliases; review its edits and command permissions |
| Read-only agents | `.github/agents/test-reviewer.agent.md`, `.github/agents/api-contract-checker.agent.md` | Confirm discovery and supported tool aliases in each client |
| Skill | `.github/skills/failure-triage/SKILL.md` | Copy the whole skill folder; supply sanitised observations only |
| Prompt templates | `.github/prompts/plan-issue.prompt.md`, `.github/prompts/write-tests.prompt.md` | VS Code prompt-file support depends on the harness; app/CLI slash-command support (verify). Fallback: paste the body and replace its input variables |
| Optional issue template | `.github/ISSUE_TEMPLATE/copilot-task.yml` | Create the `copilot-ready` label if you want automatic labelling |

**Do not copy `.github/workflows/pages.yml` into the test repo.** It publishes this pack's `docs/`. Keep the target repository's existing pipeline.

Community toolkits and MCP servers are optional. Existing repository files are enough to start; do not copy credentials or assume one client's permissions carry over to another.

[Guide index](index.md) · [Next: install and sign in](01-install.md)
