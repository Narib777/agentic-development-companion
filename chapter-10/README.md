# Chapter 10: Agent Mode and Autonomous Execution — Companion Code

This directory contains all configuration files, prompt templates, and reference materials extracted from Chapter 10 of *Agentic Development* (Second Edition).

## Permission Configuration Files (`settings-*.json`)

These files are meant for `~/.claude/settings.json` or project-level `.claude/settings.json`. Start with the secure baseline and customize for your needs.

**Warning:** `settings-bypass-permissions.json` switches off all permission checks (as does `--dangerously-skip-permissions`), so Claude can run any command without asking. Use it only in a throwaway container or virtual machine, never on your own computer.

The printed book may show older, broader settings. The versions here are safer.

| File | Description |
|------|-------------|
| `settings-accept-edits.json` | Basic mode: edits files, and runs `mkdir`, `touch`, `rm`, `rmdir`, `mv`, `cp` and `sed` inside the project, without asking |
| `settings-bypass-permissions.json` | Full bypass mode: **no permission checks** (throwaway container or virtual machine only) |
| `settings-granular-permissions.json` | Fine-grained allow/ask per tool type |
| `settings-deny-dangerous.json` | Denies `rm -rf`, commands containing `DROP TABLE` in capitals and edits to `*.env`; asks before `git push`, including `git -C dir push`. It misses `rm -fr`, lowercase SQL, and pushes made by scripts, aliases or a full path to `git`. Protect important branches on the server too |
| `settings-pattern-based.json` | Allow exact commands (tests, `git status`, build). The test and build commands run your project's code |
| `settings-production.json` | Team production config with allow/ask/deny layers |
| `settings-credential-protection.json` | Block AI from reading sensitive files (.env, .pem, keys) |
| `settings-env-var-protection.json` | Block AI from echoing environment secrets |
| `settings-prompt-injection-defense.json` | Denies `curl`, `wget`, `sh`, `bash`, `zsh`, `sudo` and commands containing `base64` then `decode` (so not `base64 -d`). Full paths, other shells and other download tools get past it: a deny list is not a full barrier |
| `settings-secure-baseline.json` | **Starting point**: pre-approves only `git status`, asks before writes, commits, pushes and installs, and denies some secret files and risky commands, such as those starting with `curl` or `wget` (a full path or `sh -c` gets past that). It is not a sandbox |
| `settings-tiered-sensitivity.json` | Directory-based sensitivity tiers (public/internal/confidential/restricted). Its `context.excludePaths` block is not a documented setting; rely on the `deny` rules |
| `settings-governance-logging.json` | Illustration only: Claude Code's documented settings have no `logging` key, so this turns nothing on |

`settings-credential-protection.json`, `settings-env-var-protection.json`, `settings-deny-dangerous.json` and `settings-prompt-injection-defense.json` are fragments to merge: your own file must set `"defaultMode": "default"`, or newer versions can start in `auto` mode. The VS Code extension ignores this setting in project files, so set it in `~/.claude/settings.json` too.

**Limits:** rules are not a sandbox. Claude Code checks each part of a piped command separately, so a rule cannot match across a `|`. Do not combine a file that auto-approves edits with one that pre-approves test or build commands: together they run edited code without asking.

### If you installed the older files

Older versions pre-approved commands such as `npm:*` and `npm run*`. In `.claude/settings.json` (project) or `~/.claude/settings.json`, replace the whole `"permissions"` block with this one, and check `.claude/settings.local.json` for approvals you no longer want:

```json
  "permissions": {
    "deny": [
      "Read(*.env*)",
      "Read(*secret*)",
      "Read(*credential*)",
      "Read(*.pem)",
      "Read(*.key)",
      "Edit(*.env*)",
      "Edit(*.pem)",
      "Edit(*.key)",
      "Bash(rm -rf*)",
      "Bash(*--force*)",
      "Bash(curl *)",
      "Bash(wget *)",
      "Bash(*>>/etc/*)",
      "Bash(chmod 777*)",
      "Bash(*DROP *)",
      "Bash(*DELETE FROM*WHERE 1=1*)"
    ],
    "allow": [
      "Bash(git status)"
    ],
    "ask": [
      "Write(*)",
      "Bash(git commit*)",
      "Bash(git push*)",
      "Bash(npm install*)",
      "Bash(npm publish*)"
    ],
    "defaultMode": "default"
  }
```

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
5. **Add CLAUDE.md security** -- Append `claude-md-security-boundaries.md` to your project's CLAUDE.md

Run these from this directory. They add to your files or leave them alone:

Change the PROJECT line to your own folder first.

```bash
PROJECT=/path/to/your/project
if [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
  mkdir -p ~/.claude "$PROJECT/.github/workflows"
  if [ -e ~/.claude/settings.json ]; then echo "~/.claude/settings.json exists: merge by hand"; else cp settings-secure-baseline.json ~/.claude/settings.json; fi
  if [ -e "$PROJECT/.github/workflows/ai-review.yml" ]; then echo "$PROJECT/.github/workflows/ai-review.yml exists: merge by hand"; else cp ai-security-review.yml "$PROJECT/.github/workflows/ai-review.yml"; fi
  { echo; cat claude-md-security-boundaries.md; } >> "$PROJECT/CLAUDE.md"
else
  echo "Nothing done: set PROJECT to an existing folder first"
fi
```

## License

Code examples are provided under the MIT License for use in your own projects.
Book content remains copyrighted by Synthetic Insights.
