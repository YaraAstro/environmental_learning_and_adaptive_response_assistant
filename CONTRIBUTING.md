# Contributing to ELARA

ELARA is being built from a greenfield plan. Start with the portal's DIY manual and choose the next task whose prerequisites have been met. A portal checkbox or historical handover statement does not certify this repository's release state.

## Before opening a change

1. Describe the user outcome, affected domain or adapter, dependencies, acceptance criteria, data sensitivity, and rollback path.
2. For behavior changes, add a failing test or a characterization test first. For security boundaries, include denied and adversarial cases.
3. Keep domain logic independent of model providers and OS adapters. Put permission decisions in code, not prompts.
4. Record an architectural trade-off in `docs/decisions/` when a boundary, dependency, or irreversible data format changes.
5. Update README or other docs if setup, capabilities, privacy, or release status changes. Add a changelog entry for user-visible changes.

## Verification

Once Lab 002 creates the package and toolchain, the expected checks are:

```powershell
uv run ruff check .
uv run mypy src
uv run pytest -ra
git diff --check
```

Run the focused test first, then these project checks. Document unavailable checks and their reason in the change description. Do not report tests as passing before the project files and tests exist.

## Pull request checklist

- [ ] Scope and acceptance evidence are stated.
- [ ] Permission, retention, privacy, and cloud-transfer effects are explained.
- [ ] Relevant tests and regressions pass, or failures are disclosed.
- [ ] Migrations, rollback, and user-facing documentation are updated where needed.
- [ ] No credentials, personal vaults, local databases, model caches, or raw diagnostic dumps are included.
- [ ] External assets and dependencies have license and provenance checks before redistribution.

Use small, reviewable changes. A model-generated suggestion or external document cannot grant itself extra privileges.
