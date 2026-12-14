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

## Testing agents, skills and MCP servers

**★ = suggested starting point**, not organisational approval. These are external resources, not bundled installations. For an unclear story, start with `grill-me`. For an existing suite, try `test-gap-audit`. For a browser journey, explore the flow before generating a Playwright test.

**Before using these resources:**

- Review community agents, skills and any scripts they invoke. Fork and pin a reviewed revision before team use. The links below point to current upstream sources, not pinned copies.
- Confirm client support, permissions and organisational approval. For Copilot Business and Enterprise, ask an admin to check the **MCP servers in Copilot** policy, which is off by default. Enabling the policy does not grant access to a connected service.
- Use synthetic fixtures and approved non-production targets only. Keep raw traces, screenshots containing private data and internal links out of shared reports. Agents that change product code are not suitable for test-only tasks.

### Agents from [Awesome Copilot](https://github.com/github/awesome-copilot)

| Agent | What it does |
|---|---|
| ★ [Playwright Tester Mode](https://github.com/github/awesome-copilot/blob/main/agents/playwright-tester.agent.md) | Explores the app with Playwright MCP, then writes, runs and fixes Playwright tests. |
| ★ [QA](https://github.com/github/awesome-copilot/blob/main/agents/qa-subagent.agent.md) | Plans tests, looks for defects and edge cases, and verifies implementations. |
| ★ [TDD Red Phase](https://github.com/github/awesome-copilot/blob/main/agents/tdd-red.agent.md) | Writes failing tests from an issue before implementation. |
| [TDD Green Phase](https://github.com/github/awesome-copilot/blob/main/agents/tdd-green.agent.md) | Writes the minimum product code needed to pass the failing tests. |
| [TDD Refactor Phase](https://github.com/github/awesome-copilot/blob/main/agents/tdd-refactor.agent.md) | Improves code quality and security while keeping tests green. |
| [Quality Playbook](https://github.com/github/awesome-copilot/blob/main/agents/quality-playbook.agent.md) | Audits a codebase in six quality engineering phases. |
| [Accessibility Runtime Tester](https://github.com/github/awesome-copilot/blob/main/agents/accessibility-runtime-tester.agent.md) | Checks keyboard flows, focus, dialogs and form errors in a browser against WCAG criteria. |
| [Gem Browser Tester](https://github.com/github/awesome-copilot/blob/main/agents/gem-browser-tester.agent.md) | Checks end-to-end browser journeys, usability and visual regressions. |

### Skills from Awesome Copilot

With GitHub CLI 2.90 or later, use `gh skills install github/awesome-copilot <skill-name>`. Replace `<skill-name>` with a name below. For a team fork, substitute its repository and add `--pin <reviewed-commit-sha>`.

| Skill | What it does |
|---|---|
| ★ [playwright-generate-test](https://github.com/github/awesome-copilot/tree/main/skills/playwright-generate-test) | Generates a Playwright test from a scenario using Playwright MCP. |
| ★ [playwright-explore-website](https://github.com/github/awesome-copilot/tree/main/skills/playwright-explore-website) | Explores a site to identify journeys worth testing. |
| [playwright-automation-fill-in-form](https://github.com/github/awesome-copilot/tree/main/skills/playwright-automation-fill-in-form) | Fills forms using Playwright MCP. |
| [webapp-testing](https://github.com/github/awesome-copilot/tree/main/skills/webapp-testing) | Checks a change in a browser and captures console errors, failed requests and screenshots. |
| ★ [test-gap-audit](https://github.com/github/awesome-copilot/tree/main/skills/test-gap-audit) | Identifies missing, weak or stale tests without editing files. |
| ★ [breakdown-test](https://github.com/github/awesome-copilot/tree/main/skills/breakdown-test) | Builds a test strategy, task breakdown and quality plan. |
| [quality-playbook](https://github.com/github/awesome-copilot/tree/main/skills/quality-playbook) | Generates tests linked to specifications and runs multiple review passes across models. |
| ★ [csharp-xunit](https://github.com/github/awesome-copilot/tree/main/skills/csharp-xunit) | Applies xUnit practices to .NET unit tests. |
| [csharp-nunit](https://github.com/github/awesome-copilot/tree/main/skills/csharp-nunit) | Covers NUnit practices, including data-driven tests. |
| [csharp-mstest](https://github.com/github/awesome-copilot/tree/main/skills/csharp-mstest) | Covers MSTest 3.x/4.x and modern assertions. |
| [java-junit](https://github.com/github/awesome-copilot/tree/main/skills/java-junit) | Covers JUnit 5/6, AssertJ, Mockito and coverage. |
| [pytest-coverage](https://github.com/github/awesome-copilot/tree/main/skills/pytest-coverage) | Runs pytest with coverage and adds tests for gaps. |
| [agentic-eval](https://github.com/github/awesome-copilot/tree/main/skills/agentic-eval) | Reviews AI outputs using self-critique, evaluator loops and rubrics. |

### Skills from [Matt Pocock](https://github.com/mattpocock/skills) (MIT licence)

The upstream Copilot CLI commands install the **plugin bundle**, not just the four skills below. Review the whole bundle first. Skip the first command if the marketplace is already registered.

```text
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock
```

| Skill | What it does |
|---|---|
| ★ [grill-me](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) | Asks questions to clarify the plan and acceptance criteria. |
| ★ [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) | Guides red-green-refactor cycles and distinguishes useful tests from brittle ones. |
| ★ [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) | Reproduces and minimises a failure, then guides a fix and regression test. |
| ★ [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) | Reviews a change against coding standards and the specification separately. |

### MCP servers

| Server | Why a test engineer would use it |
|---|---|
| ★ [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Drives a running app to inspect the page and identify reliable selectors. Copilot cloud agent includes it by default; check availability in your own client. |
| ★ [Atlassian MCP server](https://github.com/atlassian/atlassian-mcp-server) | Retrieves Jira stories and acceptance criteria, with access to Confluence and Bitbucket where authorised. |
| [Azure DevOps MCP](https://github.com/microsoft/azure-devops-mcp) | Reads and manages Azure Test Plans. Confirm licence coverage and permissions before updating plans. |
| [GitHub MCP server](https://github.com/github/github-mcp-server) | Connects issues and pull requests to GitHub Actions results, including failing checks. |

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
