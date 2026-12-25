# Chapter 5: Prevention-First Development - Companion Code

Code examples extracted from Chapter 5 of *Agentic Development: The Complete Guide to AI-Assisted Coding*.

## Files

### Pre-Commit Configuration Templates

| File | Description |
|------|-------------|
| `pre-commit-config-python.yaml` | Production-ready `.pre-commit-config.yaml` for Python projects (Black, Ruff, mypy, file hygiene) |
| `pre-commit-config-javascript.yaml` | Production-ready `.pre-commit-config.yaml` for JavaScript/TypeScript projects (ESLint, Prettier, file hygiene) |
| `pre-commit-config-swift.yaml` | `.pre-commit-config.yaml` for Swift/iOS projects (SwiftFormat, SwiftLint, file hygiene) |

### Custom Quality Hooks

| File | Description |
|------|-------------|
| `custom-hooks.yaml` | Custom pre-commit hook definitions: file size check, TODO detection, debug statement detection, pattern check |
| `check_patterns.sh` | Standalone script for checking project-specific problematic patterns (force unwraps, hardcoded URLs, API keys) |

### CI/CD Quality Gates

| File | Description |
|------|-------------|
| `github-actions-quality-gate.yml` | GitHub Actions workflow with dual-job quality pipeline (lint + test + coverage, then build) |

### Security

| File | Description |
|------|-------------|
| `security-hooks.yaml` | Security-focused pre-commit hooks (Bandit for Python, detect-secrets, ESLint security plugin) |
| `ai-security-checklist.md` | Comprehensive security review checklist for AI-generated code (input validation, auth, data protection, dependencies, logic) |

## Quick Start

1. Copy the appropriate language config (Python shown) to your project root as `.pre-commit-config.yaml`, only if it has none. Run this from this directory, after changing the PROJECT line to your own folder:

   ```bash
   PROJECT=/path/to/your/project
   if [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
     if [ -e "$PROJECT/.pre-commit-config.yaml" ]; then echo "$PROJECT/.pre-commit-config.yaml exists: merge by hand"; else cp pre-commit-config-python.yaml "$PROJECT/.pre-commit-config.yaml"; fi
   else
     echo "Nothing done: set PROJECT to an existing folder first"
   fi
   ```

2. Install pre-commit: `brew install pre-commit` or `pip install pre-commit`
3. Initialize hooks: `pre-commit install`
4. Test on all files: `pre-commit run --all-files`

## Customization

- Adjust the file size threshold in `custom-hooks.yaml` (default: 400 lines)
- Add project-specific patterns to `check_patterns.sh`
- Modify the coverage threshold in `github-actions-quality-gate.yml` (default: 80%)
- Combine language-specific configs with custom hooks and security hooks for a complete setup
