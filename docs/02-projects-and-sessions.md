# 2. Projects and sessions

Open this pack for reference, the practice lab for exercises, or an approved data repository for real work. Use a **session** for each task. Project labels vary by app build; do not assume every session has an isolated checkout.

## Add the repository
- **From GitHub:** use the repository-opening flow available in your build and select the intended repository.
- **From disk:** open an existing local clone or folder.

Exact add/open menu labels need confirming in the session build (verify). Check the repository path and branch before starting work.

## Choose how a session runs
| Setting | Use it for |
|---|---|
| **Model: Auto** | Default — let Copilot pick |
| **Plan** | Ask for an approach before implementation (start here); still check requested tool permissions |
| **Interactive** | Work with Copilot; approval prompts depend on your permission settings |
| **Autopilot** | Clear, bounded tasks with less interaction; not a substitute for review or verification |
| **Local vs cloud** | Local uses your machine and tools. Cloud work requires repository access and enterprise policy approval; review any resulting PR |

## Project instructions
Keep shared data engineering conventions in version-controlled repository files. Merge existing rules using [guide 00](00-bring-your-customisations.md). Do not rely on an unshared local setting for team conventions.

**Plan prompt for the lab:** "Read the example requirement in module 3 and `pipeline.py`. Identify the grain, business key, watermark, expected counts and missing rules. Do not edit files or run commands."

[Previous: install](01-install.md) · [Guide index](index.md) · [Next: canvas](03-canvas.md)
