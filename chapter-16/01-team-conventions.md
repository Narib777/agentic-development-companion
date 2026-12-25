# Agentic Development Standards

**Team:** [Team Name]
**Updated:** [Date]

## Required Context Files

Every project must have:
- [ ] CLAUDE.md at root
- [ ] context/core/SESSION_STATE.md
- [ ] context/core/ACTIVE_CONTEXT.md
- [ ] context/quality/TECHNICAL_DEBT.md

## Required Workflows

### Session Start
1. Read context files
2. Check cross-project coordination
3. Review recent SESSION_STATE.md

### Session End
1. Update SESSION_STATE.md
2. Capture any technical debt
3. Commit context changes

### Code Changes
1. Follow 100-line rule
2. Run pre-commit hooks
3. Update documentation

## Prohibited Practices

- Bypassing pre-commit without documented reason
- Committing without building
- Leaving SESSION_STATE.md stale (>3 days)
- Hardcoding secrets (ever)

## AI Tool Configuration

### Approved Tools
- Claude Code CLI
- Cursor IDE
- GitHub Copilot

### Permission Settings
- Development: bypassPermissions only in a throwaway container or virtual machine (it switches off all permission checks)
- Staging: acceptEdits only
- Production: default (ask permission)

## Quality Gates

All PRs must pass:
- Lint checks
- Type checks
- Unit tests (80% coverage)
- Integration tests
- Regression check
