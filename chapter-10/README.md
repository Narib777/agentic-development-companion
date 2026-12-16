# Chapter 10: Agent Mode and Autonomous Execution — Companion Code

This directory contains all configuration files, prompt templates, and reference materials extracted from Chapter 10 of *Agentic Development* (Second Edition).

## Permission Configuration Files (`settings-*.json`)

These files are meant for `~/.claude/settings.json` or project-level `.claude/settings.json`. Start with the secure baseline and customize for your needs.

| File | Description |
|------|-------------|
| `settings-accept-edits.json` | Basic mode: auto-approve file edits, ask for commands |
| `settings-bypass-permissions.json` | Full bypass mode (personal machines, isolated environments only) |
| `settings-granular-permissions.json` | Fine-grained allow/ask per tool type |
| `settings-deny-dangerous.json` | Block destructive operations (rm -rf, force push, DROP TABLE) |
| `settings-pattern-based.json` | Allow specific command patterns (npm, git, pytest) |
| `settings-production.json` | Team production config with allow/ask/deny layers |
| `settings-credential-protection.json` | Block AI from reading sensitive files (.env, .pem, keys) |
| `settings-env-var-protection.json` | Block AI from echoing environment secrets |
| `settings-prompt-injection-defense.json` | Block piped commands and base64 decode patterns |
| `settings-secure-baseline.json` | **Recommended starting point** -- comprehensive secure config with logging |
| `settings-tiered-sensitivity.json` | Directory-based sensitivity tiers (public/internal/confidential/restricted) |
| `settings-governance-logging.json` | Audit logging configuration for team environments |

## Task Orchestration Prompt Templates (`prompt-*.md`)

Copy these prompts into your AI tool and customize the bracketed sections for your project.

| File | Pattern | When to Use |
|------|---------|-------------|
| `prompt-sequential-orchestration.md` | Sequential steps with verification | Steps depend on each other |
| `prompt-parallel-orchestration.md` | Parallel independent analysis | Tasks are independent |
| `prompt-conditional-orchestration.md` | Branch based on outcomes | Next step varies by result |
| `prompt-retry-orchestration.md` | Bounded retry with escalation | Operations that might fail |
| `prompt-feature-branch-workflow.md` | Combined patterns for full feature | End-to-end feature implementation |
| `prompt-error-handling.md` | Explicit error handling instructions | Any autonomous task |
| `prompt-bounded-retry.md` | Max 3 attempts per failure | Test fixing, build recovery |
| `prompt-escalation-boundaries.md` | Mandatory human escalation list | Setting agent boundaries |
| `prompt-step-back-protocol.md` | Emergency pause and review | When agent behavior seems wrong |
| `prompt-recovery-protocol.md` | Full recovery procedure | When agent mode goes wrong |

## Security Templates

| File | Description |
|------|-------------|
| `prompt-security-review.md` | OWASP-based security code review prompt |
| `prompt-dependency-scan.md` | Dependency vulnerability analysis prompt |
| `prompt-infrastructure-review.md` | Terraform/CloudFormation security audit prompt |
| `aiignore-template.md` | Template for CLAUDE.md section blocking sensitive files |
| `claude-md-security-boundaries.md` | Template for CLAUDE.md instruction boundary section |
| `prompt-injection-example.py` | Example of what a prompt injection attack looks like in code |
| `security-incident-checklist.md` | AI security incident response checklist |

## CI/CD Integration

| File | Description |
|------|-------------|
| `ai-security-review.yml` | GitHub Actions workflow for AI-powered PR security review |

## How to Use

1. **Start with `settings-secure-baseline.json`** -- Copy to `~/.claude/settings.json` and customize
2. **Add credential protection** -- Merge `settings-credential-protection.json` deny rules into your config
3. **Choose orchestration patterns** -- Copy relevant prompt templates for your tasks
4. **Set up CI security** -- Add `ai-security-review.yml` to `.github/workflows/`
5. **Add CLAUDE.md security** -- Copy `claude-md-security-boundaries.md` into your project's CLAUDE.md

## License

Code examples are provided under the MIT License for use in your own projects.
Book content remains copyrighted by Synthetic Insights.
