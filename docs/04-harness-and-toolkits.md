# 4. Harnesses and toolkits

The **harness** is everything around the model that makes the agent reliable in *your* repo: context, tools and guardrails. Reuse repository files across clients where supported; discovery, tool names, permissions and prompt invocation are not automatically identical. Start with the [import checklist](00-bring-your-customisations.md).

| Layer | File / place | In this pack |
|---|---|---|
| Repo brief | `AGENTS.md` | Reference-pack rules plus an example data engineering brief |
| Custom instructions | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md` | Pipeline (notebooks, SQL, transforms) and data contract conventions |
| Custom agents | `.github/agents/*.agent.md` | `pipeline-author` makes changes; `pipeline-reviewer` and `data-contract-checker` are read-only |
| Prompts | `.github/prompts/*.prompt.md` | `plan-pipeline-change`, `write-data-tests`; app/CLI invocation needs checking (verify) |
| Skills | `.github/skills/<name>/SKILL.md` | `pipeline-failure-triage` drafts an investigation from sanitised evidence |
| Tools (MCP) | Client-specific configuration | No MCP configuration is bundled; use approved servers only |
| Plugins | Client-specific installation | Optional bundles; no plugin is required by this pack |

## Data engineering agents, skills and MCP servers

**★ = suggested starting point**, not organisational approval. These are external resources, not bundled installations. For an unclear requirement, start with `grill-me`. For Fabric context, try the `fabric-lakehouse` skill. For a suspected data gap, reconcile before you optimise.

**Before using these resources:**

- Review community agents, skills and any scripts they invoke. Fork and pin a reviewed revision before team use. The links below point to current upstream sources, not pinned copies.
- Confirm client support, permissions and organisational approval. For Copilot Business and Enterprise, ask an admin to check the **MCP servers in Copilot** policy, which is off by default. Enabling the policy does not grant access to a connected service.
- Use synthetic data and approved non-production workspaces only. An MCP server that can query a workspace can read whatever your identity can read: never point one at production or patient data. Keep raw outputs and internal links out of shared reports.

### Agents from [Awesome Copilot](https://github.com/github/awesome-copilot)

| Agent | What it does |
|---|---|
| ★ [Spark Performance](https://github.com/github/awesome-copilot/blob/main/agents/spark-performance.agent.md) | Diagnoses slow Spark jobs: partitioning, shuffles, skew and joins. |
| ★ [Python Notebook Sample Builder](https://github.com/github/awesome-copilot/blob/main/agents/python-notebook-sample-builder.agent.md) | Builds small, explained Python notebooks; useful for synthetic examples. |
| [Power BI Data Modeling Expert](https://github.com/github/awesome-copilot/blob/main/agents/power-bi-data-modeling-expert.agent.md) | Reviews star schemas, relationships and grain for semantic models. |
| [MS SQL DBA](https://github.com/github/awesome-copilot/blob/main/agents/ms-sql-dba.agent.md) | Helps with T-SQL, indexing and query plans; relevant to a Fabric Warehouse or SQL endpoint. |
| [Kusto Assistant](https://github.com/github/awesome-copilot/blob/main/agents/kusto-assistant.agent.md) | Writes and explains KQL, for example in a Fabric Eventhouse or Log Analytics (verify). |
| ★ [Plan](https://github.com/github/awesome-copilot/blob/main/agents/plan.agent.md) | Produces an implementation plan before any edits. |
| [Debug](https://github.com/github/awesome-copilot/blob/main/agents/debug.agent.md) | Works through a failure systematically: reproduce, isolate, fix and verify. |
| [SE Security Reviewer](https://github.com/github/awesome-copilot/blob/main/agents/se-security-reviewer.agent.md) | Reviews code for security issues, including secrets and data exposure. |

### Skills from Awesome Copilot

With GitHub CLI 2.90 or later, use `gh skills install github/awesome-copilot <skill-name>`. Replace `<skill-name>` with a name below. For a team fork, substitute its repository and add `--pin <reviewed-commit-sha>`.

| Skill | What it does |
|---|---|
| ★ [fabric-lakehouse](https://github.com/github/awesome-copilot/tree/main/skills/fabric-lakehouse) | Provides context on Fabric Lakehouse components, schemas, shortcuts and access control. |
| ★ [sql-server-table-reconciliation](https://github.com/github/awesome-copilot/tree/main/skills/sql-server-table-reconciliation) | Compares tables to find missing, extra or changed rows. |
| ★ [sql-code-review](https://github.com/github/awesome-copilot/tree/main/skills/sql-code-review) | Reviews SQL for correctness, security and maintainability. |
| [sql-optimization](https://github.com/github/awesome-copilot/tree/main/skills/sql-optimization) | Suggests query and indexing improvements. |
| [sql-object-impact-analysis](https://github.com/github/awesome-copilot/tree/main/skills/sql-object-impact-analysis) | Finds what depends on a table, view or procedure before you change it. |
| [power-bi-model-design-review](https://github.com/github/awesome-copilot/tree/main/skills/power-bi-model-design-review) | Reviews a semantic model's design, relationships and measures. |
| ★ [pytest-coverage](https://github.com/github/awesome-copilot/tree/main/skills/pytest-coverage) | Runs pytest with coverage and adds tests for gaps in transform code. |
| ★ [test-gap-audit](https://github.com/github/awesome-copilot/tree/main/skills/test-gap-audit) | Identifies missing, weak or stale checks without editing files. |
| [breakdown-plan](https://github.com/github/awesome-copilot/tree/main/skills/breakdown-plan) | Breaks a feature into a plan with tasks and dependencies. |
| [security-review](https://github.com/github/awesome-copilot/tree/main/skills/security-review) | Reviews a change for security risks, including secrets and data exposure. |

### Skills from [Matt Pocock](https://github.com/mattpocock/skills) (MIT licence)

The upstream Copilot CLI commands install the **plugin bundle**, not just the three skills below. Review the whole bundle first. Skip the first command if the marketplace is already registered.

```text
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock
```

| Skill | What it does |
|---|---|
| ★ [grill-me](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) | Asks questions to clarify the plan, grain, keys and acceptance criteria. |
| ★ [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) | Reproduces and minimises a failure, then guides a fix and regression check. |
| [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) | Reviews a change against coding standards and the specification separately. |

### MCP servers

| Server | Why a data engineer would use it |
|---|---|
| ★ [Fabric MCP](https://github.com/microsoft/fabric-mcp) | Gives the agent Fabric API and item context (workspaces, Lakehouses, notebooks). Check which tools it exposes and use a non-production workspace (verify). |
| ★ [Microsoft Learn MCP](https://github.com/MicrosoftDocs/mcp) | Grounds answers about Fabric, Spark and Azure in current Microsoft documentation. Read-only, no data access. |
| [Azure MCP](https://github.com/microsoft/mcp) | Inspects Azure resources such as storage, Key Vault metadata and monitoring. Scope the identity carefully. |
| [Azure DevOps MCP](https://github.com/microsoft/azure-devops-mcp) | Reads work items, repos and pipelines. Confirm permissions before updating anything. |
| [GitHub MCP server](https://github.com/github/github-mcp-server) | Connects issues and pull requests to GitHub Actions results, including failing checks. |

## Optional community toolkits
- Awesome Copilot (community instructions, agents, skills, configurations): <https://github.com/github/awesome-copilot>
- HVE Core (Hypervelocity Engineering instructions, prompts and agents): <https://github.com/microsoft/hve-core>
- Spec Kit (spec-driven development): <https://github.com/github/spec-kit>
- Example full-stack template with Copilot skills and spec workflow: <https://github.com/vicperdana/agent-toolkit>

Confirm organisational approval before installing MCP servers or plugins.
None of these toolkits is required to use the examples.

## Coming from Azure DevOps?
If your team uses Azure DevOps for work items, repos or Fabric deployment, keep existing workflows. An MCP integration is optional; check compatibility, authentication, exposed tools and approval before use. No server or credentials are bundled here.

[Previous: canvas](03-canvas.md) · [Guide index](index.md) · [Next: guardrails and tokens](05-guardrails-and-tokens.md)
