# Chapter 9: Effective AI Prompting for Development

Companion code for Chapter 9 of *Agentic Development* (Second Edition).

This chapter's companion materials are prompt templates and reference documents rather than executable code. Each file contains tested prompt patterns you can copy, customize, and use in your own development workflow.

## Contents

| File | Description |
|------|-------------|
| `01-multi-step-task-template.md` | Multi-step task pattern with feature implementation and bug fix examples |
| `02-verification-patterns.md` | Build, test, manual, and complete verification prompt patterns |
| `03-parallel-execution-patterns.md` | Parallel reading, exploration, and operation patterns with dependency guidance |
| `04-prompt-library.md` | Full development prompt library: session management, feature implementation, bug fix, code review, refactoring, debug assistance, architecture decisions, performance investigation, and migration templates |
| `05-anti-patterns-reference.md` | The five common anti-patterns with before/after examples and quick-reference summary table |
| `06-precision-evolution-example.md` | Three-version evolution from vague to precise prompt, with precision checklist |

## How to Use

1. **Start with the prompt library** (`04-prompt-library.md`) for ready-to-use templates
2. **Study the anti-patterns** (`05-anti-patterns-reference.md`) to avoid common mistakes
3. **Use the multi-step template** (`01-multi-step-task-template.md`) for complex tasks
4. **Add verification** (`02-verification-patterns.md`) to every implementation prompt
5. **Customize for your project** by replacing placeholder references with your actual file paths, patterns, and conventions

## Customization Tips

These templates use generic placeholders like `[FEATURE NAME]` and `src/services/`. Replace these with your project's actual:
- File paths and directory structure
- Architecture patterns (MVVM, MVC, microservices, etc.)
- Testing framework and commands
- Build tool and commands
- Context file locations (CLAUDE.md, SESSION_STATE.md, etc.)

Save customized versions in your project's context directory for team-wide use.
