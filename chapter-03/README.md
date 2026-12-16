# Chapter 3: The Context Management System

Companion code for Chapter 3 of *Agentic Development* (Second Edition).

This directory contains all context file templates, directory scaffolding scripts, and examples referenced in the chapter. Use the "Put It Into Practice" prompts at the end of Chapter 3 to generate customized versions for your project.

## Files

| File | Description |
|------|-------------|
| `create-context-structure.sh` | Shell script that creates the complete context directory structure for a new project |
| `CLAUDE-template.md` | Starter CLAUDE.md template with all recommended sections |
| `SESSION_STATE-template.md` | SESSION_STATE.md template for session continuity |
| `ACTIVE_CONTEXT-template.md` | ACTIVE_CONTEXT.md template for focused work sessions |
| `cursor-project-rule.mdc` | Cursor IDE project rule template (equivalent to CLAUDE.md for Cursor) |
| `session-start-prompt.md` | Recommended session start prompt for loading context |
| `session-end-prompt.md` | Recommended session end prompt for saving state |
| `context-review-checklist.md` | Weekly context file hygiene checklist |

## Usage

These files are reference implementations. The chapter's "Put It Into Practice" prompts will generate versions customized to your specific project, tech stack, and team structure.

To use directly:
- Run `create-context-structure.sh` in your project root to scaffold the full directory structure
- Copy and customize the template files for your project
- Use the session prompts to establish your daily workflow

## Quick Start

```bash
# Create context structure
chmod +x create-context-structure.sh
./create-context-structure.sh

# Customize CLAUDE.md for your project
cp CLAUDE-template.md /path/to/your/project/CLAUDE.md
# Edit with your project details
```

## License

Code examples are provided under the MIT License.
