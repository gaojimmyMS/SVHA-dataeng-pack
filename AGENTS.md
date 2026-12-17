# St Vincent's Health Australia data engineering reference pack

This repository contains documentation and reusable GitHub Copilot customisations for SVHA data engineers. It has no pipeline, Fabric workspace or data. Do not run pipelines or deploy from here.

Keep guides 00–05 and modules 1–8 aligned with `docs/index.md` and `docs/_data/navigation.yml`. Check local Markdown links and YAML front matter. Every exercise must work independently, with a self-check and a route that does not require Copilot. Keep executable examples in the separate [practice lab](https://github.com/gaojimmyMS/svha-dataeng-demo). Use Australian English and fictional examples, not claims about SVHA internal systems, data or business rules.

## Example brief for an approved data repository

Merge only relevant guidance into existing instructions. Confirm the team's actual paths, commands, workspaces, data contracts, permissions and definition of done first.

1. Trace each change to an agreed requirement. State the grain, business key and watermark of every table affected. Flag unknown rules rather than inferring them from the current implementation.
2. Use synthetic or approved de-identified data and non-production workspaces only. Never expose patient, staff or clinical information, identifiers, credentials, connection strings or raw logs.
3. Reuse the existing notebooks, libraries and checks. Keep transforms idempotent and reconcile each layer against the source. Keep unrelated business logic out of the change.
4. Record the revision, workspace, data mode, commands or runs, row counts by layer, results and gaps. Preserve the first failure and label reruns separately.
5. Request human review. Do not weaken checks, filter out failing rows or promote to production to make a run look successful.
