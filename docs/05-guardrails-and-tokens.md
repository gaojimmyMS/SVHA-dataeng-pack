# 5. Guardrails, models and tokens

- **Health data:** use synthetic fixtures only. Keep patient, staff and clinical information, identifiers (including MRNs and Medicare numbers), financial records, internal URLs, connection strings and credentials out of prompts, logs, screenshots, notebooks and issues. Do not upload production extracts, sample rows or raw logs, even "just to show the shape". Describe the schema instead.
- **Privacy and policy:** follow SVHA privacy, information security and data governance policies and the Australian Privacy Principles. De-identification is a governed process, not something to improvise in a prompt. If unsure whether data is permitted, treat it as not permitted and ask the data owner.
- **Execution:** confirm an approved non-production workspace and synthetic data before running notebooks or pipelines. Keep production workspaces, destructive operations (overwrite, delete, `VACUUM`) and promotions out of scope, including in Autopilot.
- **Evidence:** distinguish not run, blocked, passed and failed. Preserve the initial failure and record reruns separately. A successful pipeline status, or a check that compares a layer with itself, is not proof of correct data.
- **Same rules for humans and agents:** branch protection, required reviews, Actions checks and deployment pipeline approvals apply to every change.
- **Models:** confirm which models and execution locations are permitted for the task. Availability depends on your build and entitlement.
- **Tokens:** keep one task per session. Point to relevant approved files and schemas instead of pasting full notebooks or outputs. Record usage only when available and required.

[Previous: harnesses and toolkits](04-harness-and-toolkits.md) · [Guide index](index.md) · [Cheat sheet](cheat-sheet.md)
