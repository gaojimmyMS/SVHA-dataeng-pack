# GitHub Copilot for SVHA data engineers

- Read `AGENTS.md` first. This is a reference pack, not a runnable pipeline. Apply the following examples only in an approved target repository or Microsoft Fabric workspace.
- Map each requirement to grain, business keys, watermark, edge cases (late, duplicate, missing or malformed rows) and an observable expected result. Ask about ambiguous rules and missing data contracts.
- Follow existing notebook, SQL, test and naming conventions. Keep transforms idempotent and deterministic; do not change agreed business logic to make a check pass.
- Use synthetic data and approved non-production workspaces only. Exclude patient, staff and clinical information, identifiers, financial records, credentials, connection strings, raw logs and internal URLs.
- Reconcile against the source, not the layer you just built. Separate designed checks from executed ones, local runs from Fabric runs, and observations from hypotheses. Report failures, reruns and untested risks for human review.
