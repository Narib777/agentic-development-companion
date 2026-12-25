# Chapter 2: Setting Up Your AI Development Environment

Companion code for Chapter 2 of *Agentic Development* (Second Edition).

This directory contains all configuration files, setup scripts, and examples referenced in the chapter. Use the "Put It Into Practice" prompts at the end of Chapter 2 to generate customized versions for your environment.

## Files

| File | Description |
|------|-------------|
| `settings-global.json` | Claude Code global settings that pre-approve nothing and deny reading common secret files |
| `settings-project.json` | Project-specific Claude Code settings (pre-approves exactly `npm test`, `pytest` and `git status`; the two test commands run your project's code, so use this only in code you trust) |
| `settings-security.json` | Permission rules with deny/ask/allow ordering (pre-approves only `git status`) |
| `privacy-deny-rules.json` | Permission deny rules that prevent AI from reading sensitive files. A fragment to merge: your own file must set `defaultMode` |
| `mcp-servers.json` | MCP server configuration for Claude Code (filesystem, GitHub). GitHub entry, `@anthropic-ai/mcp-server-github`: This package name doesn't install any more. Use the vendor's current official server, and check it before you run it. |
| `cursor-project-rule.mdc` | Cursor IDE project rule file template |
| `shell-aliases.sh` | Shell aliases and shortcuts for agentic development |
| `install-node-linux.sh` | Node.js installation via nvm (Linux); downloads the installer and asks before running it |
| `environment-check.sh` | Complete environment verification script |
| `sensitive-files-context.md` | CLAUDE.md template section for excluding sensitive files |

## Usage

These files are reference implementations. The chapter's "Put It Into Practice" prompts will generate versions customized to your specific setup, operating system, and project requirements.

**Warning:** `bypassPermissions` and `--dangerously-skip-permissions` switch off all permission checks, so Claude can run any command without asking. Use them only in a throwaway container or virtual machine.

The printed book may show older, broader settings. The versions here are safer.

**If you already copied the older files:**

1. In `~/.claude/settings.json`, replace the whole `"permissions"` block with this one (keep your other settings):

```json
  "permissions": {
    "defaultMode": "default",
    "allow": [],
    "deny": [
      "Read(//**/*.env*)",
      "Read(//**/*secret*)",
      "Read(//**/*credential*)",
      "Read(//**/*.pem)",
      "Read(//**/*.key)",
      "Read(~/.ssh/**)",
      "Read(~/.aws/**)",
      "Read(~/.netrc)"
    ]
  }
```

2. Delete the `alias ci=...` line from your shell file, and run `unalias ci` in any open terminal.
3. If you copied the older project or security settings into a project, replace their `"permissions"` block with the one in the matching file here.

`"defaultMode": "default"` is set because Claude Code v2.1.283 and later otherwise start terminal and VS Code sessions in `auto` mode, which runs many actions without asking ([permission modes](https://code.claude.com/docs/en/permission-modes)); the VS Code extension ignores this setting in project files, so set it in `~/.claude/settings.json` too.

In `default` mode, Claude Code reads files inside the project you start it in without asking, and asks before reading outside it, so no `Read`, `Glob` or `Grep` allow rule is needed ([permissions documentation](https://code.claude.com/docs/en/permissions)). The `deny` rules block Claude's file tools from files with those names, including source files whose names contain `secret`, `credential` or `.env`. They are not a sandbox: a program Claude runs can still read them.

To use directly, run these from this directory.

Install the settings only if you have none. If you already have `~/.claude/settings.json`, this leaves it untouched; merge the `deny` entries and `defaultMode` into it by hand:

```bash
mkdir -p ~/.claude
if [ -e ~/.claude/settings.json ]; then
  echo "~/.claude/settings.json exists: merge by hand"
else
  cp settings-global.json ~/.claude/settings.json
fi
```

Back up your shell file, then add the aliases to the end of it (they replace any aliases you have with the same names). For bash, use `~/.bashrc` in place of `~/.zshrc`:

```bash
if [ -e ~/.zshrc ]; then cp ~/.zshrc ~/.zshrc.backup-$(date +%Y%m%d-%H%M%S); fi
{ echo; cat shell-aliases.sh; } >> ~/.zshrc
```

Copy the Cursor rule into your project, only if it has none:

Change the PROJECT line to your own folder first.

```bash
PROJECT=/path/to/your/project
if [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
  mkdir -p "$PROJECT/.cursor/rules"
  if [ -e "$PROJECT/.cursor/rules/project.mdc" ]; then echo "$PROJECT/.cursor/rules/project.mdc exists: merge by hand"; else cp cursor-project-rule.mdc "$PROJECT/.cursor/rules/project.mdc"; fi
else
  echo "Nothing done: set PROJECT to an existing folder first"
fi
```

Then:
- Run `environment-check.sh` to verify your setup

## License

Code examples are provided under the MIT License.
