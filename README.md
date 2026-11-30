<p align="center">
  <img src="docs/assets/elara-hero.svg" alt="ELARA: Environmental Learning and Adaptive Response Assistant. Build a companion. Own its cognition." width="100%">
</p>

# ELARA

**Environmental Learning & Adaptive Response Assistant** is a proposed local-first digital companion whose identity, memory, permissions, and learning are owned by the application rather than by a particular language model. It aims to understand *authorized* digital context, help with goals, and improve through measured, reversible changes.

> **Project status:** This repository is at the **v0.0 documentation and setup stage**. It contains no runnable ELARA application yet. The developer portal's 20 November 2026 handover describes a separate historical pre-v0.1 implementation; its claims are reference material, not the state of this repository.

## Start here

The [ELARA Developer Portal](../assets/ELARA_Developer_Portal_From_Zero/index.html) is the source planning guide. If this repository is checked out without the sibling `assets` directory, open a separate copy of the portal and follow its **DIY build manual**. The portal is a static site; open `index.html` directly or serve its folder locally.

1. Read the portal [overview](../assets/ELARA_Developer_Portal_From_Zero/index.html), [architecture blueprint](../assets/ELARA_Developer_Portal_From_Zero/architecture.html), and [project map](../assets/ELARA_Developer_Portal_From_Zero/map.html).
2. Begin with [DIY manual M00 / Lab 001](../assets/ELARA_Developer_Portal_From_Zero/manual.html). The build starts from an empty folder; do not treat the handover's old implementation as already present here.
3. Use the [environment setup](../assets/ELARA_Developer_Portal_From_Zero/environment.html) for Windows tooling and Linux preparation. The planned baseline is Python 3.12, `uv`, pytest, Ruff, and mypy.
4. Complete each milestone's tests and review gate before claiming that milestone is implemented.

No `uv sync`, test, or run command is currently available in this repository because `pyproject.toml` and source files have not been created. Lab 002 creates those files.

## Design at a glance

```text
User request
    ↓
Identity + consent-scoped context + source-linked memory
    ↓
ELARA orchestrator → interchangeable local/cloud model adapter
    ↓
Typed action proposal → code-enforced permission gateway
    ↓
Scoped adapter execution → verification + audit
    ↓
Outcome evidence → evaluated learning proposal → approval / rollback
```

The planned canonical store is local SQLite, with FTS5 retrieval before any optional semantic index. Windows is the first target; the domain core should remain Linux-ready. Ollama is an optional local inference backend. Pydantic AI is the proposed orchestration layer. React, FastAPI, voice, and a 3D avatar are later product layers, not prerequisites for the first architecture milestone.

## Roadmap

| Milestone | Goal | State here |
| --- | --- | --- |
| v0.0 | Contracts, deny-by-default policy, fake runtime, deterministic tests, CI | Documentation started |
| v0.1 | Persistent CLI, provider adapter, bounded read-only workspace access, local API/UI and security checks | Planned |
| v0.2 | Correctable, provenance-tracked memory and FTS5 | Planned |
| v0.3 | Consent-scoped, expiring digital context | Planned |
| v0.4 | Outcome-based learning proposals with frozen evaluations and rollback | Planned |
| v0.5 | Versioned, tested skills | Planned |
| v0.6 | Companion UI, opt-in voice, and 3D presence | Planned |
| v0.7 | Approved cross-app workflows and durable execution | Planned |
| v1.0 | Installable digital release with recovery and privacy controls | Planned |
| v2.0 | Physical context only after separate safety validation | Future research |

See the portal [manual](../assets/ELARA_Developer_Portal_From_Zero/manual.html), [repository map](../assets/ELARA_Developer_Portal_From_Zero/repo-map.html), [stack decisions](../assets/ELARA_Developer_Portal_From_Zero/stack.html), [visual specification](../assets/ELARA_Developer_Portal_From_Zero/visual.html), and [diagram library](../assets/ELARA_Developer_Portal_From_Zero/diagrams.html) for the complete plan. The [original engineering guide](../assets/ELARA_Developer_Portal_From_Zero/implementation.html), [technical handover](../assets/ELARA_Developer_Portal_From_Zero/handover.html), and [sources and templates](../assets/ELARA_Developer_Portal_From_Zero/resources.html) are reference material.

## Project rules

- No tool action is authorized by a model response, retrieved page, prompt, or document. Enforce permissions again at execution time.
- Local data stays local by default. Any cloud transmission needs an explicit configured policy and appropriate consent.
- Memory must be inspectable, correctable, exportable, and deletable; raw observed context should not be retained by default.
- Learning may propose changes to preferences, retrieval, strategies, and skills. It cannot silently change the constitution, permissions, credentials, or audit trail.
- Report observed outcomes and uncertainty. Do not present memory insertion or model self-assessment as proof of learning.

These are design requirements, **not guarantees supplied by the current repository**.

## Working on ELARA

Read [CONTRIBUTING.md](CONTRIBUTING.md) before contributing and [SECURITY.md](SECURITY.md) before handling security reports or implementing a sensitive adapter. Architectural decisions belong in `docs/decisions/` using the [ADR template](docs/decisions/README.md). Record user-visible changes in [CHANGELOG.md](CHANGELOG.md).

## License and artwork

See [LICENSE.md](LICENSE.md) for the repository license and [NOTICE.md](NOTICE.md) for the separate treatment of ELARA visual assets and third-party components. The hero above is a project reference image, not a screenshot of a working application.

