# Australian Unity test engineering reference pack

This repository contains documentation and reusable GitHub Copilot customisations. It has no application, test runner or test environment. Do not run application commands or deploy from here.

Keep guides 00–05 and modules 1–8 aligned with `docs/index.md` and `docs/_data/navigation.yml`. Check local Markdown links and YAML front matter. Every exercise must work independently, with a self-check and a route that does not require Copilot. Keep executable examples in the separate practice repository. Use Australian English and fictional examples, not claims about internal systems.

## Example brief for an approved test repository

Merge only relevant guidance into existing instructions. Confirm the team's actual paths, commands, contracts, permissions and definition of done first.

1. Trace each case to an agreed requirement and risk. Flag unknown outcomes rather than inferring them from the implementation.
2. Use isolated synthetic fixtures and approved non-production targets only. Never expose personal, health or financial data, credentials or raw logs.
3. Reuse the existing framework. Prefer observable outcomes, deterministic waits and independent setup and cleanup. Keep product changes out of test-only tasks.
4. Record the revision, environment, mock or integration mode, checks run, results and gaps. Preserve first failures and label retries separately.
5. Request human review. Do not weaken assertions, skip failures or approve a release to make a run look successful.
