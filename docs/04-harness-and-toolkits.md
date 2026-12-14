# 4. Harnesses and toolkits

The **harness** is everything around the model that makes the agent reliable in *your* repo: context, tools and guardrails. Reuse repository files across clients where supported; discovery, tool names, permissions and prompt invocation are not automatically identical. Start with the [import checklist](00-bring-your-customisations.md).

| Layer | File / place | In this pack |
|---|---|---|
| Repo brief | `AGENTS.md` | Reference-pack rules plus an example test brief |
| Custom instructions | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md` | Test automation and API contract conventions |
| Custom agents | `.github/agents/*.agent.md` | `test-author` writes tests; `test-reviewer` and `api-contract-checker` are read-only |
| Prompts | `.github/prompts/*.prompt.md` | `plan-issue`, `write-tests`; app/CLI invocation needs checking (verify) |
| Skills | `.github/skills/<name>/SKILL.md` | `failure-triage` drafts an investigation from sanitised evidence |
| Tools (MCP) | Client-specific configuration | No MCP configuration is bundled; use approved servers only |
| Plugins | Client-specific installation | Optional bundles; no plugin is required by this pack |

Check the installed app's supported MCP/plugin configuration and reload steps before the demo (verify). Do not assume a repository URL is an installable marketplace.

## Optional community toolkits
- Awesome Copilot (community instructions, agents, skills, configurations): <https://github.com/github/awesome-copilot>
- HVE Core (Hypervelocity Engineering instructions, prompts and agents): <https://github.com/microsoft/hve-core>
- Spec Kit (spec-driven development): <https://github.com/github/spec-kit>
- Example full-stack template with Copilot skills and spec workflow: <https://github.com/vicperdana/agent-toolkit>

Confirm organisational approval before installing MCP servers or plugins.
None of these toolkits is required to use the examples.

## Coming from Azure DevOps?
If your team uses Azure DevOps, keep existing workflows. An MCP integration is optional; check compatibility, authentication, exposed tools and approval before use. No server or credentials are bundled here.

[Previous: canvas](03-canvas.md) · [Guide index](index.md) · [Next: guardrails and tokens](05-guardrails-and-tokens.md)
