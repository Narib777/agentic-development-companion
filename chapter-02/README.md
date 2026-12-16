# Chapter 2: Setting Up Your AI Development Environment

Companion code for Chapter 2 of *Agentic Development* (Second Edition).

This directory contains all configuration files, setup scripts, and examples referenced in the chapter. Use the "Put It Into Practice" prompts at the end of Chapter 2 to generate customized versions for your environment.

## Files

| File | Description |
|------|-------------|
| `settings-global.json` | Claude Code global settings with permission configuration and tool allowlist |
| `settings-project.json` | Project-specific Claude Code settings (scoped permissions) |
| `settings-security.json` | Security-focused permission rules with deny/ask/allow ordering |
| `privacy-deny-rules.json` | Permission deny rules that prevent AI from reading sensitive files |
| `mcp-servers.json` | MCP server configuration for Claude Code (filesystem, GitHub) |
| `cursor-project-rule.mdc` | Cursor IDE project rule file template |
| `shell-aliases.sh` | Shell aliases and shortcuts for agentic development |
| `install-node-linux.sh` | Node.js installation via nvm (Linux) |
| `environment-check.sh` | Complete environment verification script |
| `sensitive-files-context.md` | CLAUDE.md template section for excluding sensitive files |

## Usage

These files are reference implementations. The chapter's "Put It Into Practice" prompts will generate versions customized to your specific setup, operating system, and project requirements.

To use directly:
- Copy `settings-global.json` to `~/.claude/settings.json`
- Copy `shell-aliases.sh` contents into your `~/.zshrc` or `~/.bashrc`
- Copy `cursor-project-rule.mdc` to `.cursor/rules/project.mdc` in your project
- Run `environment-check.sh` to verify your setup

## License

Code examples are provided under the MIT License.
