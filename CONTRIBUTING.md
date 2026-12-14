# Contributing

Propose one focused improvement per PR. This is a reference pack for Australian Unity test engineers, not a runnable suite.

1. Open an issue describing the task, expected behaviour and acceptance criteria, then create a branch.
2. Check existing examples before adding `.github/agents/name.agent.md` or `.github/skills/name/SKILL.md`. Use a unique lowercase, hyphenated name.
3. Include YAML front matter: agents need a `description` and an explicit, minimal `tools` list; skills need `name` (matching the folder) and `description` (including when to use it). Follow existing examples.
4. Try the agent or skill on a small synthetic example in the intended client. Record expected vs actual behaviour, permissions, client limitations and anything not tested. Do not claim cross-client compatibility without checking it.
5. Update the relevant guide and check Markdown links and front matter. Include the issue, rationale and demonstration result in the PR; request peer review before merging.

Keep Australian English and small diffs. Use fictional scenarios and synthetic data only. Never include personal, health or financial information, credentials, raw logs or internal URLs. Toolkits and MCP/plugin dependencies must stay optional and require organisational approval. Do not copy the Pages workflow into a test repo.

Validate automation in an approved test repository and non-production environment. Label mock results and unexecuted cases clearly.
