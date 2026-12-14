---
applyTo: "tests/**,e2e/**,**/*.spec.*,**/*.test.*"
---
- Name the behaviour and expected result. Use the existing runner, helpers and stable user-facing selectors where applicable.
- Arrange independent synthetic state, wait for observable conditions rather than fixed delays and clean up even after failure.
- Check outcomes, including unchanged state on rejection when required. Do not mask a failure with retries, skips or weaker assertions.
