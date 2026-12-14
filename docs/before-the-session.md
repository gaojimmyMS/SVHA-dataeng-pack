---
title: Before the session
description: Readiness checks for Australian Unity test engineers using GitHub Copilot.
---
# Before the session

**Purpose:** prepare the GitHub Copilot app for test design, automation and failure analysis.

For a read-only discussion, this pack and the [fictional requirement](modules/03-plan-a-change.md) are enough. The execution checks below apply only if you plan to run a real suite.

## Account and app

- Use your authorised GitHub account and confirm the required Copilot entitlement.
- Confirm repository access and any organisation SSO requirements.
- Install and sign in to the app using the [installation guide](01-install.md). App availability, models and controls depend on your build and policy (verify).
- Keep VS Code and Copilot CLI available if they are already part of your workflow. Neither needs replacing.

## Repository and local tooling

- Obtain an approved test repository and a requirement with agreed acceptance criteria.
- Read its README for runner versions, setup, fixture cleanup and the command for a focused baseline check.
- Confirm the intended clone, branch and working-tree state before letting an agent edit files.
- Locate existing instructions, agents and skills. Merge relevant examples; do not overwrite team rules.
- Confirm whether dependencies are mocked or connected to approved non-production services. Do not guess endpoints or environment settings.

## Evidence and safety

- Use synthetic test data only. Keep credentials outside source control and out of screenshots.
- Identify the suite's CI checks, reporting location and how to share sanitised evidence.
- Treat connectors, MCP servers, plugins and cloud execution as optional. Check approval, authentication and permissions before relying on them.
- Do not configure production access or copy this pack's Pages workflow into the suite.

## How to use the modules

Modules 1–2 cover readiness and reusable context. Modules 3–6 cover risk-based design, automation, review and failure triage. Modules 7–8 cover defect reporting and tool selection.

They are reference material, not extra exercises or a new event schedule. Model/token detail remains a separate topic; the modules only capture practical guardrails and evidence.

[Start: module 1 - setup check](modules/01-setup-check.md) | [Module index](index.md#modules-title)
