# 5. Guardrails, models and tokens

- **Data:** use synthetic fixtures only. Keep personal, health and financial information, internal URLs and credentials out of prompts, logs, screenshots and issues. Do not upload raw traces or production extracts.
- **Execution:** confirm an approved non-production target and isolated data before running tests. Keep production and destructive operations out of scope, including in Autopilot.
- **Evidence:** distinguish not run, blocked, passed and failed. Preserve the initial failure and record retries separately. A generated test is not proof of coverage.
- **Same rules for humans and agents:** branch protection, required reviews and Actions checks apply to every PR.
- **Models:** confirm which models and execution locations are permitted for the task. Availability depends on your build and entitlement.
- **Tokens:** keep one task per session. Point to relevant approved files instead of pasting full reports. Record usage only when available and required.

[Previous: harnesses and toolkits](04-harness-and-toolkits.md) · [Guide index](index.md) · [Cheat sheet](cheat-sheet.md)
