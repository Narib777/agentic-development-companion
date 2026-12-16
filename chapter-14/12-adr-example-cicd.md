# ADR-007: Dual-Layer Quality Gate Architecture

## Status

Accepted

## Date

2026-01-15

## Context

Our team of 8 developers ships 15-20 pull requests per week. We've experienced two
production incidents in the past quarter caused by code that passed local testing but
failed under CI conditions. Additionally, three developers have bypassed pre-commit
hooks using `--no-verify` to meet sprint deadlines, and the resulting code had linting
issues that required follow-up PRs to fix.

We need a quality gate architecture that balances developer velocity with code quality
assurance, and that cannot be bypassed for production-bound code.

## Decision

We will implement a dual-layer quality gate system:

**Layer 1 (Local):** Pre-commit hooks running lint, format check, and unit tests on
changed files. These provide fast feedback (under 30 seconds) but can be bypassed in
emergencies.

**Layer 2 (CI):** GitHub Actions workflow running the full quality suite (lint, format,
type check, full test suite, build) on every push and pull request. This layer is
enforced via branch protection rules and cannot be bypassed.

Layer 2 runs everything Layer 1 runs, plus comprehensive checks. If a developer
bypasses Layer 1, Layer 2 catches the issues before merge.

## Consequences

### Positive
- Developers get fast local feedback (Layer 1) without waiting for CI
- Production branches are protected by non-bypassable checks (Layer 2)
- Redundancy means bypassing Layer 1 doesn't compromise quality
- Clear separation of "fast feedback" vs "authoritative gate"

### Negative
- CI runs take 4-6 minutes (parallel jobs), adding wait time before merge
- Maintaining two layers requires keeping them in sync
- Storage costs for CI runners and artifact retention

### Neutral
- Developers may rely more on Layer 2 and bypass Layer 1 frequently
- Need to document which layer is authoritative (Layer 2)

## Alternatives Considered

### Alternative 1: CI-Only Quality Gates
- **Pros:** Single layer to maintain, no local tooling required
- **Cons:** No fast local feedback, developers wait 4-6 minutes for every check
- **Why rejected:** Developer experience suffers; encourages "push and pray" workflow

### Alternative 2: Local-Only Quality Gates (Honor System)
- **Pros:** Fastest feedback, no CI costs
- **Cons:** Can be bypassed, no enforcement on production branches
- **Why rejected:** Two incidents already caused by bypassed local checks

### Alternative 3: Mandatory Local Gates (Block Bypass)
- **Pros:** Catches everything locally, no CI needed
- **Cons:** Cannot truly prevent bypass (developers can uninstall hooks), blocks
  legitimate emergency commits
- **Why rejected:** False sense of security; still needs CI as backup

## References

- [DORA Metrics Research](https://dora.dev) — Deployment frequency and change failure rate
- ADR-003: Branch Protection Configuration
- ADR-005: Pre-commit Hook Selection
